import type { Actor } from '../domain/actor';
import { findOpen } from '../domain/approval';
import { fingerprint } from '../domain/fingerprint';
import type { ApprovalSubject } from '../domain/fingerprint';
import type { ActionLogRepository } from '../repositories/action-log';
import type { ApprovalRepository } from '../repositories/approval';
import { requireDone, retryCommand } from './run-command';

/** Asks for a yes to exactly this content. Asking again returns the request that is still open. */
export async function requestApproval(
  input: { name: string; subject: ApprovalSubject; expiresAt: string; actor: Actor },
  { approvals, actionLog }: { approvals: ApprovalRepository; actionLog: ActionLogRepository }
): Promise<{ approvalId: string }> {
  const { name, subject, expiresAt, actor } = input;
  const contentFingerprint = fingerprint(subject);
  const earlier = await approvals.findByFingerprint(contentFingerprint);
  const open = findOpen(earlier, new Date(), ['REQUESTED', 'VALID']);

  if (open) return { approvalId: open.id };

  const result = await retryCommand({
    command: 'approval.request',
    actor,
    subject: { type: subject.subjectType, id: subject.subjectId },
    // A new number once every earlier request is used or expired; the same one for a double click.
    idempotencyKey: `approval:${contentFingerprint}:request-${earlier.length + 1}`,
    actionLog,
    execute: () => approvals.create({ name, subject, fingerprint: contentFingerprint, expiresAt })
  });

  return { approvalId: requireDone(result) };
}
