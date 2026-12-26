import { beforeEach, expect, test } from 'vite-plus/test';

import { approvalScenario } from '../__tests__/fakes/approval-scenario';
import { approve } from './approve';
import { consumeApproval } from './consume-approval';
import { requestApproval } from './request-approval';

let scenario = approvalScenario();

beforeEach(async () => {
  scenario = approvalScenario();
  await requestApproval({ name: 'Offerta Rossi v1', ...scenario }, scenario);
});

const now = new Date('2027-01-01T00:00:00Z');

const consume = (change: Partial<Parameters<typeof consumeApproval>[0]> = {}) =>
  consumeApproval({ approvalId: 'approval-1', ...scenario, now, ...change }, scenario);

const giveApproval = () => approve({ approvalId: 'approval-1', actor: scenario.actor }, scenario);

test('uses a given approval, and only once', async () => {
  await giveApproval();
  await consume();

  expect(scenario.approvals.records).toMatchObject([
    { status: 'USED', usedAt: '2027-01-01T00:00:00.000Z' }
  ]);
  await expect(consume()).rejects.toMatchObject({ code: 'APPROVAL_ALREADY_USED' });
});

test('two simultaneous requests cannot both use it', async () => {
  await giveApproval();

  const results = await Promise.allSettled([consume(), consume()]);

  expect(results).toMatchObject([
    { status: 'fulfilled' },
    { status: 'rejected', reason: { code: 'APPROVAL_ALREADY_USED' } }
  ]);
});

test('one cent of difference refuses the approval and marks it superseded', async () => {
  await giveApproval();

  await expect(
    consume({ subject: { ...scenario.subject, amountMicros: '10085260000' } })
  ).rejects.toMatchObject({ code: 'APPROVAL_CONTENT_CHANGED' });
  expect(scenario.approvals.records).toMatchObject([{ status: 'SUPERSEDED' }]);
});

test('a request nobody approved cannot be used and stays open', async () => {
  await expect(consume()).rejects.toMatchObject({ code: 'APPROVAL_NOT_VALID' });
  expect(scenario.approvals.records).toMatchObject([{ status: 'REQUESTED' }]);
});

test('an expired approval cannot be used', async () => {
  await giveApproval();

  await expect(consume({ now: new Date('2999-01-01T00:00:00Z') })).rejects.toMatchObject({
    code: 'APPROVAL_EXPIRED'
  });
});
