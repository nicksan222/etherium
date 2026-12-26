import { groupConversations } from 'src/domain/conversation';
import type { Email } from 'src/domain/conversation';

import { equals, isOneOf, readRecords } from './records';

type Message = Omit<Email, 'threadId'> & { messageThreadId: string | null };

type Contacts = { id: string; pointOfContactId: string | null };

/**
 * Reads the conversations with the people and the opportunities of the event. The person at the
 * screen reads them, so Twenty leaves out whatever they may not see.
 */
export async function readEventConversations(eventProjectId: string) {
  const ofEvent = { filter: equals('eventProjectId', eventProjectId) };
  const [opportunities, roles] = await Promise.all([
    readRecords<Contacts>('opportunities', ofEvent),
    readRecords<{ personId: string | null }>('eventRoles', ofEvent)
  ]);
  const people = [
    ...opportunities.flatMap(({ pointOfContactId }) => pointOfContactId ?? []),
    ...roles.flatMap(({ personId }) => personId ?? [])
  ];

  const targets = [
    ...(await readTargets(
      'targetOpportunityId',
      opportunities.map(({ id }) => id)
    )),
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
