import { beforeEach, expect, test } from 'vite-plus/test';

import { approvalScenario } from '../__tests__/fakes/approval-scenario';
import { approve } from './approve';
import { requestApproval } from './request-approval';

let scenario = approvalScenario();

beforeEach(async () => {
  scenario = approvalScenario();
  await requestApproval({ name: 'Offerta Rossi v1', ...scenario }, scenario);
});

const approvalId = 'approval-1';

test('records who said yes', async () => {
  await approve({ approvalId, actor: scenario.actor }, scenario);

  expect(scenario.approvals.records).toMatchObject([
    { status: 'VALID', approvedByMemberId: 'member-1', approvedAt: expect.any(String) }
  ]);
});

test('an automatic run cannot approve', async () => {
  await expect(approve({ approvalId, actor: { kind: 'SYSTEM' } }, scenario)).rejects.toMatchObject({
    code: 'MEMBER_REQUIRED'
  });
});

test('a person whose role has no such right cannot approve', async () => {
  const rights = { canApproveOffers: async () => false };

  await expect(
    approve({ approvalId, actor: scenario.actor }, { ...scenario, rights })
  ).rejects.toMatchObject({ code: 'APPROVAL_RIGHT_MISSING' });
  expect(scenario.approvals.records).toMatchObject([{ status: 'REQUESTED' }]);
});

test('approving twice, or an approval that does not exist, is refused', async () => {
  await approve({ approvalId, actor: scenario.actor }, scenario);

  await expect(approve({ approvalId, actor: scenario.actor }, scenario)).rejects.toMatchObject({
    code: 'APPROVAL_NOT_REQUESTED'
  });
  await expect(
    approve({ approvalId: 'missing', actor: scenario.actor }, scenario)
  ).rejects.toMatchObject({ code: 'APPROVAL_NOT_FOUND' });
});
