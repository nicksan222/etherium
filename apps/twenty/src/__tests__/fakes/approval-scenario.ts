import type { ApprovalSubject } from 'src/domain/fingerprint';

import { inMemoryActionLog } from './in-memory-action-log';
import { inMemoryApprovals } from './in-memory-approvals';

/** What the tests of the three approval commands start from. */
export function approvalScenario() {
  const subject: ApprovalSubject = {
    subjectType: 'OFFER',
    subjectId: 'offer-1',
    recipient: 'cliente@example.com',
    account: null,
    amountMicros: '10085250000',
    currency: 'EUR',
    content: { lines: 2 }
  };

  return {
    subject,
    actor: { kind: 'MEMBER', memberId: 'member-1' } as const,
    expiresAt: '2999-01-01T00:00:00.000Z',
    approvals: inMemoryApprovals(),
    actionLog: inMemoryActionLog(),
    rights: { canApproveOffers: async () => true }
  };
}
