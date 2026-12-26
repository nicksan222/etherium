import { DomainError } from './domain-error';
import { fingerprint } from './fingerprint';
import type { ApprovalSubject } from './fingerprint';

export type ApprovalStatus = 'REQUESTED' | 'VALID' | 'USED' | 'SUPERSEDED' | 'REJECTED';

export type Approval = {
  id: string;
  status: ApprovalStatus;
  fingerprint: string;
  /** An ISO instant with its offset. From this instant on the approval is worth nothing. */
  expiresAt: string;
};

/** The first approval in one of these states that has not expired. */
export function findOpen(
  approvals: Approval[],
  now: Date,
  statuses: ApprovalStatus[]
): Approval | undefined {
  return approvals.find(
    ({ status, expiresAt }) => statuses.includes(status) && now.getTime() < toTime(expiresAt)
  );
}

/** Throws unless a person can still say yes to the request. */
export function checkApprovable(approval: Approval, now: Date): void {
  if (approval.status !== 'REQUESTED')
    throw new DomainError(
      'APPROVAL_NOT_REQUESTED',
      'Questa richiesta di approvazione è già stata gestita.'
    );

  checkNotExpired(approval, now);
}

/** Throws unless the approval still covers exactly this subject. */
export function checkUsable(approval: Approval, subject: ApprovalSubject, now: Date): void {
  if (approval.status === 'USED')
    throw new DomainError('APPROVAL_ALREADY_USED', 'Questa approvazione è già stata usata.');

  if (approval.status !== 'VALID')
    throw new DomainError(
      'APPROVAL_NOT_VALID',
      'Questa approvazione non è valida: serve il sì di chi approva.'
    );

  checkNotExpired(approval, now);

  if (approval.fingerprint !== fingerprint(subject))
    throw new DomainError(
      'APPROVAL_CONTENT_CHANGED',
      "Il contenuto è cambiato dopo l'approvazione: chiedi una nuova approvazione."
    );
}

/** Asks whether time is left, not whether it ran out: an unreadable date is `NaN` and is refused. */
function checkNotExpired({ expiresAt }: Approval, now: Date): void {
  if (!(now.getTime() < toTime(expiresAt)))
    throw new DomainError(
      'APPROVAL_EXPIRED',
      "L'approvazione è scaduta: chiedi una nuova approvazione."
    );
}

/**
 * `Date.parse` alone finds a date in "until 2099", reads a missing offset as local time and turns
 * 30 February into 2 March.
 */
function toTime(instant: string): number {
  const isInstant = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:\d{2})$/;
  const dayExists = new Date(instant.slice(0, 10)).getUTCDate() === Number(instant.slice(8, 10));

  return isInstant.test(instant) && dayExists ? Date.parse(instant) : Number.NaN;
}

/** The permission an administrator adds to the role of whoever approves offers. */
export const approveOffersFlag = 'APPROVE_OFFERS';
