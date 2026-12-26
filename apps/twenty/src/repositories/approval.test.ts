import { expect, test } from 'vite-plus/test';

import { approvalScenario } from '../__tests__/fakes/approval-scenario';
import { graphqlServer, page } from '../__tests__/fakes/graphql-server';
import { approvalRepository } from './approval';

const { subject, expiresAt } = approvalScenario();

test('creates a request with what a person must see to decide', async () => {
  const server = graphqlServer({ data: { createApproval: { id: 'approval-1' } } });
  const approval = { name: 'Offerta Rossi v1', subject, fingerprint: 'abc', expiresAt };

  expect(await approvalRepository(server.client).create(approval)).toBe('approval-1');
  expect(server.requests[0]?.variables).toEqual({
    v1: {
      name: 'Offerta Rossi v1',
      fingerprint: 'abc',
      expiresAt,
      status: 'REQUESTED',
      subjectType: 'OFFER',
      subjectId: 'offer-1',
      recipient: 'cliente@example.com',
      amount: { amountMicros: '10085250000', currencyCode: 'EUR' }
    }
  });
});

test('reads one approval, or undefined when there is none', async () => {
  const approval = { id: 'approval-1', status: 'VALID', fingerprint: 'abc', expiresAt };
  const server = graphqlServer(
    page('approvals', [approval]),
    page('approvals', []),
    page('approvals', [approval])
  );
  const approvals = approvalRepository(server.client);

  expect(await approvals.find('approval-1')).toEqual(approval);
  expect(await approvals.find('missing')).toBeUndefined();
  expect(await approvals.findByFingerprint('abc')).toEqual([approval]);
  expect(server.requests[2]?.variables).toMatchObject({ v1: { fingerprint: { eq: 'abc' } } });
});

test('writes a change', async () => {
  const server = graphqlServer({ data: { updateApproval: { id: 'approval-1' } } });

  await approvalRepository(server.client).update('approval-1', { status: 'SUPERSEDED' });

  expect(server.requests[0]?.variables).toEqual({ v1: 'approval-1', v2: { status: 'SUPERSEDED' } });
});

test('the latest request about a record is the first the server gives', async () => {
  const latest = { id: 'approval-2', status: 'REQUESTED', fingerprint: 'abc', expiresAt };
  const server = graphqlServer(page('approvals', [latest]));

  expect(await approvalRepository(server.client).findLatest('offer-1')).toEqual(latest);
  expect(server.requests[0]?.variables).toMatchObject({
    v1: { subjectId: { eq: 'offer-1' } },
    v2: [{ createdAt: 'DescNullsLast' }]
  });
});
