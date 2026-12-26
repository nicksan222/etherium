import type { Actor } from '../domain/actor';
import { checkApprovable } from '../domain/approval';
import { DomainError } from '../domain/domain-error';
import type { ActionLogRepository } from '../repositories/action-log';
import type { ApprovalRepository } from '../repositories/approval';
import type { MemberRights } from '../repositories/member-rights';
import { requireDone, retryCommand } from './run-command';

/** Records the yes of a person who may give it. Automatic runs never approve. */
export async function approve(
  { approvalId, actor }: { approvalId: string; actor: Actor },
  {
    approvals,
    actionLog,
    rights
  }: { approvals: ApprovalRepository; actionLog: ActionLogRepository; rights: MemberRights }
): Promise<void> {
  if (actor.kind !== 'MEMBER')
    throw new DomainError('MEMBER_REQUIRED', 'Solo una persona può approvare.');

  if (!(await rights.canApproveOffers()))
    throw new DomainError('APPROVAL_RIGHT_MISSING', 'Il tuo ruolo non può approvare le offerte.');

  const now = new Date();

  checkApprovable(await requireApproval(approvals, approvalId), now);

  const result = await retryCommand({
    command: 'approval.approve',
    actor,
    subject: { type: 'approval', id: approvalId },
    idempotencyKey: `approval:${approvalId}:approve`,
    actionLog,
    execute: () =>
      approvals.update(approvalId, {
        status: 'VALID',
        approvedAt: now.toISOString(),
        approvedByMemberId: actor.memberId
      })
  });

  requireDone(result);
}

export async function requireApproval(approvals: ApprovalRepository, id: string) {
  const approval = await approvals.find(id);

  if (!approval) throw new DomainError('APPROVAL_NOT_FOUND', "L'approvazione non esiste.");

  return approval;
}
