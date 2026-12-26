import type { Actor } from '../domain/actor';
import { DomainError } from '../domain/domain-error';
import { remainingCopies } from '../domain/erasure';
import type { ActionLogRepository } from '../repositories/action-log';
import type { EraseRepository } from '../repositories/erase-person';
import { requireDone, retryCommand } from './run-command';

/** Also what `scripts/reapply-erasures.ts` looks for in the log. */
export const erasePersonCommand = 'person.erase';

/** Deletes a person for good and says which copies are left for a person to deal with. */
export async function erasePerson(
  { personId, actor }: { personId: string; actor: Actor },
  { people, actionLog }: { people: EraseRepository; actionLog: ActionLogRepository }
): Promise<{ erasedAt: string; remaining: string[] }> {
  if (!(await people.exists(personId)))
    throw new DomainError('PERSON_NOT_FOUND', 'La persona non esiste.');

  const result = await retryCommand({
    command: erasePersonCommand,
    actor,
    subject: { type: 'person', id: personId },
    idempotencyKey: `person:${personId}:erase`,
    actionLog,
    execute: () => people.destroy(personId)
  });

  requireDone(result);

  return { erasedAt: new Date().toISOString(), remaining: [...remainingCopies] };
}
