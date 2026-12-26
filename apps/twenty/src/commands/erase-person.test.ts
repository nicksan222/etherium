import { expect, test } from 'vite-plus/test';

import { inMemoryActionLog } from '../__tests__/fakes/in-memory-action-log';
import { erasePerson } from './erase-person';

const actor = { kind: 'MEMBER', memberId: 'member-1' } as const;

function directory(...ids: string[]) {
  const people = new Set(ids);

  return {
    ids: people,
    actionLog: inMemoryActionLog(),
    people: {
      exists: async (id: string) => people.has(id),
      async destroy(id: string) {
        people.delete(id);
      }
    }
  };
}

test('deletes the person and says which copies are left', async () => {
  const twenty = directory('person-1', 'person-2');

  expect(await erasePerson({ personId: 'person-1', actor }, twenty)).toEqual({
    erasedAt: expect.any(String),
    remaining: expect.arrayContaining([expect.stringContaining('backup')])
  });
  expect([...twenty.ids]).toEqual(['person-2']);
  expect(twenty.actionLog.entries).toMatchObject([
    { command: 'person.erase', subject: { type: 'person', id: 'person-1' }, status: 'DONE' }
  ]);
});

test('refuses a person who does not exist', async () => {
  await expect(erasePerson({ personId: 'person-1', actor }, directory())).rejects.toMatchObject({
    code: 'PERSON_NOT_FOUND'
  });
});
