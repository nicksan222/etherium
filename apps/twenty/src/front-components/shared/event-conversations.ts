import { readConversations } from './conversations';
import { equals, readRecords } from './records';

type Contacts = { id: string; pointOfContactId: string | null };

/** Reads the conversations with the people and the opportunities of the event. */
export async function readEventConversations(eventProjectId: string) {
  const ofEvent = { filter: equals('eventProjectId', eventProjectId) };
  const [opportunities, roles] = await Promise.all([
    readRecords<Contacts>('opportunities', ofEvent),
    readRecords<{ personId: string | null }>('eventRoles', ofEvent)
  ]);

  return readConversations({
    opportunities: opportunities.map(({ id }) => id),
    people: [
      ...opportunities.flatMap(({ pointOfContactId }) => pointOfContactId ?? []),
      ...roles.flatMap(({ personId }) => personId ?? [])
    ]
  });
}
