import { expect, test } from 'vite-plus/test';

import { checkEvent } from './event-check';
import type { CheckedSession } from './event-check';

const session = (changes: Partial<CheckedSession> = {}): CheckedSession => ({
  id: 'session-1',
  name: 'Plenaria',
  startsAt: '2027-05-10T09:00:00Z',
  endsAt: '2027-05-10T11:00:00Z',
  venueId: 'venue-1',
  space: { id: 'space-1', venueId: 'venue-1' },
  layout: 'THEATRE',
  expectedPeople: 80,
  eventProject: { status: 'CONFIRMED' },
  capacities: [
    { layout: 'THEATRE', maxPeople: 100, sourceUrl: 'https://example.com', verifiedAt: null }
  ],
  ...changes
});

const problems = (checked: CheckedSession, others: CheckedSession[] = []) =>
  checkEvent([checked], [checked, ...others]).flatMap((found) => found.problems);

test('says nothing about a session that fits', () => {
  expect(checkEvent([session()], [session()])).toEqual([]);
});

test.each<[string, Partial<CheckedSession>, string]>([
  ['without an end', { endsAt: null }, 'Mancano'],
  ['that ends before it starts', { endsAt: '2027-05-10T08:00:00Z' }, 'prima di iniziare'],
  ['in the space of another venue', { venueId: 'venue-2' }, 'altra sede'],
  ['with too many people', { expectedPeople: 101 }, 'superano'],
  ['in a space without a proven capacity', { capacities: [] }, 'Nessuna capienza']
])('names a session %s', (_case, changes, message) => {
  expect(checkEvent([session(changes)], [])).toEqual([
    { id: 'session-1', name: 'Plenaria', problems: [expect.stringContaining(message)] }
  ]);
});

test('sees a session of another event in the same space', () => {
  const other = session({ id: 'session-2' });

  expect(problems(session(), [other])).toEqual([expect.stringContaining('già occupato')]);
  expect(problems(session(), [{ ...other, startsAt: null }])).toEqual([]);
});

test.each([null, { status: 'CANCELLED' }])(
  'a session of an event that is %j leaves the space free',
  (eventProject) => {
    expect(problems(session(), [session({ id: 'session-2', eventProject })])).toEqual([]);
  }
);

test.each<Partial<CheckedSession>>([{ space: null }, { layout: null }, { expectedPeople: null }])(
  'asks nothing about the capacity with %j',
  (changes) => {
    expect(problems(session({ ...changes, capacities: [] }))).toEqual([]);
  }
);
