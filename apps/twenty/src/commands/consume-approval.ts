import type { Actor } from '../domain/actor';
import { checkUsable } from '../domain/approval';
import { DomainError } from '../domain/domain-error';
import type { ApprovalSubject } from '../domain/fingerprint';
import type { ActionLogRepository } from '../repositories/action-log';
import type { ApprovalRepository } from '../repositories/approval';
import { requireApproval } from './approve';
import { retryCommand } from './run-command';

/**
 * Uses an approval once, for the content as it is now. The key lets only one of two simultaneous
 * requests use it. An approval of other content is marked, so nobody waits for it.
 */
export async function consumeApproval(
  input: { approvalId: string; subject: ApprovalSubject; actor: Actor; now: Date },
  { approvals, actionLog }: { approvals: ApprovalRepository; actionLog: ActionLogRepository }
): Promise<void> {
  const { approvalId, subject, actor, now } = input;
  const approval = await requireApproval(approvals, approvalId);

  try {
    checkUsable(approval, subject, now);
  } catch (error) {
    if (error instanceof DomainError && error.code === 'APPROVAL_CONTENT_CHANGED')
      await approvals.update(approvalId, { status: 'SUPERSEDED' });

    throw error;
  }

  const { status } = await retryCommand({
    command: 'approval.use',
    actor,
    subject: { type: 'approval', id: approvalId },
    idempotencyKey: `approval:${approvalId}:use`,
    actionLog,
    execute: () => approvals.update(approvalId, { status: 'USED', usedAt: now.toISOString() })
  });

  if (status !== 'DONE')
    throw new DomainError('APPROVAL_ALREADY_USED', "Quest'approvazione è già stata usata.");
}
