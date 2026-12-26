import { beforeEach, expect, test } from 'vite-plus/test';

import { approvalScenario } from '../__tests__/fakes/approval-scenario';
import { fingerprint } from '../domain/fingerprint';
import { requestApproval } from './request-approval';

let scenario = approvalScenario();

beforeEach(() => {
  scenario = approvalScenario();
});

const request = (change: Partial<Parameters<typeof requestApproval>[0]> = {}) =>
  requestApproval({ name: 'Offerta Rossi v1', ...scenario, ...change }, scenario);

test('asks for a yes to exactly this content', async () => {
  await request();

  expect(scenario.approvals.records).toMatchObject([
    { status: 'REQUESTED', fingerprint: fingerprint(scenario.subject), name: 'Offerta Rossi v1' }
  ]);
});

test('asking again returns the request that is still open', async () => {
  expect(await request()).toEqual({ approvalId: 'approval-1' });
  expect(await request()).toEqual({ approvalId: 'approval-1' });
});

test('a double click asks once', async () => {
  const results = await Promise.allSettled([request(), request()]);

  expect(results.map(({ status }) => status)).toEqual(['fulfilled', 'rejected']);
  expect(scenario.approvals.records).toHaveLength(1);
});

test('other content needs another request', async () => {
  await request();
  await request({ subject: { ...scenario.subject, amountMicros: '10085260000' } });

  expect(scenario.approvals.records).toHaveLength(2);
});

test('the same content can be asked again once the first request is used or expired', async () => {
  await request({ expiresAt: '2026-01-01T00:00:00.000Z' });
  await request();
  await scenario.approvals.update('approval-2', { status: 'USED', usedAt: '' });

  expect(await request()).toEqual({ approvalId: 'approval-3' });
});
