import { expect, test } from 'vite-plus/test';

import { validateSession } from './session';
import type { SessionInput } from './session';

const hall = { id: 'hall', venueId: 'villa' };

const session: SessionInput = {
  id: 'dinner',
  startsAt: '2027-06-12T18:00:00Z',
  endsAt: '2027-06-12T20:00:00Z',
  venueId: 'villa',
  space: hall
};

const other = (changes: Partial<SessionInput>): SessionInput => ({
  ...session,
  id: 'concert',
  ...changes
});

test.each([
  ['before', '2027-06-12T17:00:00Z'],
  ['at', '2027-06-12T18:00:00Z'],
  ['before, once offsets count,', '2027-06-12T19:30:00+02:00']
])('reports only an end %s the start, even in a taken space', (_, endsAt) => {
  expect(validateSession({ ...session, endsAt }, [other({})])).toEqual(['ENDS_BEFORE_START']);
});

test('reports a space of another venue', () => {
  expect(validateSession({ ...session, venueId: 'castle' }, [])).toEqual([
    'SPACE_OF_ANOTHER_VENUE'
  ]);
});

test.each([
  ['no space', { space: null }],
  ['a space and no venue yet', { venueId: null }]
])('accepts a session with %s', (_, changes) => {
  expect(validateSession({ ...session, ...changes }, [])).toEqual([]);
});

test.each([
  ['at the same time', {}],
  ['across its start', { startsAt: '2027-06-12T17:00:00Z', endsAt: '2027-06-12T18:01:00Z' }],
  ['inside it', { startsAt: '2027-06-12T18:30:00Z', endsAt: '2027-06-12T19:00:00Z' }],
  [
    'inside it with an offset',
    { startsAt: '2027-06-12T21:00:00+02:00', endsAt: '2027-06-12T23:00:00+02:00' }
  ]
])('reports a session in the same space %s', (_, changes) => {
  expect(validateSession(session, [other(changes)])).toEqual(['OVERLAPS_IN_SPACE']);
});

test.each([
  ['ends as it starts', { startsAt: '2027-06-12T16:00:00Z', endsAt: '2027-06-12T18:00:00Z' }],
  [
    'starts as it ends, with a negative offset',
    { startsAt: '2027-06-12T15:00:00-05:00', endsAt: '2027-06-12T16:00:00-05:00' }
  ],
  ['has no duration', { startsAt: '2027-06-12T19:00:00Z', endsAt: '2027-06-12T19:00:00Z' }],
  ['has no space', { space: null }],
  ['is the session itself', { id: session.id }]
])('accepts another session that %s', (_, changes) => {
  expect(validateSession(session, [other(changes)])).toEqual([]);
});

test('accepts three simultaneous sessions in three spaces of a venue', () => {
  const sessions = ['hall', 'garden', 'terrace'].map((id) =>
    other({ id: `session-${id}`, space: { id, venueId: 'villa' } })
  );

  expect(sessions.map((item) => validateSession(item, sessions))).toEqual([[], [], []]);
});

test('accepts two simultaneous sessions without a space', () => {
  const unplaced = { ...session, space: null };

  expect(validateSession(unplaced, [other({ space: null })])).toEqual([]);
});

test('reports every problem of a session', () => {
  const misplaced = { ...session, venueId: 'castle' };

  expect(validateSession(misplaced, [other({})])).toEqual([
    'SPACE_OF_ANOTHER_VENUE',
    'OVERLAPS_IN_SPACE'
  ]);
});

test.each(['', '2027-06-12', '2027-06-12T18:00:00', '2027-13-12T18:00:00Z'])(
  'rejects the instant "%s"',
  (startsAt) => {
    expect(() => validateSession({ ...session, startsAt }, [])).toThrow('ISO instant');
  }
);
