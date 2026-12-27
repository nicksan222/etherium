import { groupConversations } from 'src/domain/conversation';
import type { Conversation, Email } from 'src/domain/conversation';

import { isOneOf, readRecords } from './records';

type Message = Omit<Email, 'threadId'> & { messageThreadId: string | null };

/** The records whose emails to look for, by identifier. */
type Correspondents = { opportunities?: string[]; companies?: string[]; people?: string[] };

/**
 * Reads the conversations with any of these records. The person at the screen reads them, so
 * Twenty leaves out whatever they may not see.
 */
export async function readConversations({
  opportunities = [],
  companies = [],
  people = []
}: Correspondents): Promise<Conversation[]> {
  const targets = [
    ...(await readTargets('targetOpportunityId', opportunities)),
    ...(await readTargets('targetCompanyId', companies)),
    ...(await readTargets('targetPersonId', people))
  ];
  const messages = await readByIds<Message>(
    'messages',
    'messageThreadId',
    targets.map(({ messageThreadId }) => messageThreadId)
  );

  return groupConversations(
    messages.map(({ messageThreadId, ...message }) => ({ ...message, threadId: messageThreadId }))
  );
}

const readTargets = (field: string, ids: string[]) =>
  readByIds<{ messageThreadId: string }>('messageThreadTargets', field, ids);

/** Asks for a few at a time, because the list travels in the address of the request. */
async function readByIds<T>(objects: string, field: string, ids: string[]): Promise<T[]> {
  const pending = [...new Set(ids)];
  const records: T[] = [];

  while (pending.length > 0)
    records.push(
      ...(await readRecords<T>(objects, { filter: isOneOf(field, pending.splice(0, 40)) }))
    );

  return records;
}
