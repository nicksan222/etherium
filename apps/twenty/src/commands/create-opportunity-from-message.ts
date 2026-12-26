import type { Actor } from '../domain/actor';
import { DomainError } from '../domain/domain-error';
import type { ActionLogRepository } from '../repositories/action-log';
import type { MessageRepository } from '../repositories/message';
import type { OpportunityRepository } from '../repositories/opportunity';
import type { PersonRepository } from '../repositories/person';
import { requireDone, retryCommand } from './run-command';

type Repositories = {
  messages: MessageRepository;
  people: PersonRepository;
  opportunities: OpportunityRepository;
  actionLog: ActionLogRepository;
};

/** Opens a request from an email. It copies who wrote and the subject, and reads nothing else. */
export async function createOpportunityFromMessage(
  { messageId, actor }: { messageId: string; actor: Actor },
  { messages, people, opportunities, actionLog }: Repositories
): Promise<{ opportunityId: string }> {
  const message = await messages.find(messageId);

  if (!message) throw new DomainError('MESSAGE_NOT_FOUND', "L'email non esiste o non la vedi.");

  const { sender, subject } = message;

  if (!sender) throw new DomainError('SENDER_MISSING', "L'email non ha un mittente.");

  const sourceKey = `message:${messageId}:opportunity`;

  const result = await retryCommand({
    command: 'message.create-opportunity',
    actor,
    subject: { type: 'message', id: messageId },
    idempotencyKey: sourceKey,
    actionLog,
    async execute() {
      // Twenty links most senders by itself, also through their other addresses.
      const known = sender.person ?? (await people.findByEmail(sender.email));

      const { id } = await opportunities.createFromEmail({
        sourceKey,
        // Never the name of who wrote, which would outlive the person if they are erased.
        name: subject.trim() || 'Richiesta via email',
        pointOfContactId: known?.id ?? (await people.create(sender)),
        companyId: known?.companyId ?? null
      });

      return id;
    }
  });

  return { opportunityId: requireDone(result) };
}
