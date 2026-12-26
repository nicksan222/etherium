import { expect, test } from 'vite-plus/test';

import { graphqlServer } from '../__tests__/fakes/graphql-server';
import { actionLogRepository } from './action-log';

const entry = {
  idempotencyKey: 'offer-1:freeze',
  command: 'offer.freeze',
  actor: { kind: 'MEMBER', memberId: 'member-1' },
  subject: { type: 'offer', id: 'offer-1' },
  deleteAfter: '2029-01-01'
} as const;

const duplicate = { errors: [{ message: 'duplicate', extensions: { code: 'BAD_USER_INPUT' } }] };

const existing = (nodes: object[]) => ({
  data: { actionLogs: { edges: nodes.map((node) => ({ node })) } }
});

test('starts a new entry with everything needed to read it later', async () => {
  const server = graphqlServer({ data: { createActionLog: { id: 'log-1' } } });

  expect(await actionLogRepository(server.client).start(entry)).toEqual({ id: 'log-1' });
  expect(server.requests[0]?.variables).toEqual({
    v1: {
      idempotencyKey: 'offer-1:freeze',
      command: 'offer.freeze',
      actorKind: 'MEMBER',
      actorMemberId: 'member-1',
      subjectType: 'offer',
      subjectId: 'offer-1',
      status: 'STARTED',
      deleteAfter: '2029-01-01'
    }
  });
});

test('returns the entry that already holds the key', async () => {
  const createdAt = '2026-12-26T10:00:00.000Z';
  const server = graphqlServer(duplicate, existing([{ status: 'DONE', createdAt }]));

  expect(await actionLogRepository(server.client).start(entry)).toEqual({
    existing: { status: 'DONE', startedAt: new Date(createdAt) }
  });
});

test('an error that is not a duplicate is thrown as it came', async () => {
  const server = graphqlServer(duplicate, existing([]));

  await expect(actionLogRepository(server.client).start(entry)).rejects.toThrow('duplicate');
});

test('records how the command ended', async () => {
  const server = graphqlServer({ data: { updateActionLog: { id: 'log-1' } } });

  await actionLogRepository(server.client).finish('log-1', {
    status: 'FAILED',
    errorCode: 'OFFER_EMPTY',
    finishedAt: new Date('2026-12-26T10:00:00.000Z')
  });

  expect(server.requests[0]?.variables).toEqual({
    v1: 'log-1',
    v2: { status: 'FAILED', errorCode: 'OFFER_EMPTY', finishedAt: '2026-12-26T10:00:00.000Z' }
  });
});
