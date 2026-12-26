import type { Actor } from '../domain/actor';
import type { ActionLogRepository } from '../repositories/action-log';
import type { ApprovalRepository } from '../repositories/approval';
import type { OfferRepository } from '../repositories/offer';
import { offerToSend } from './offer-to-send';
import { requestApproval } from './request-approval';

const approvalLastsDays = 7;

/** Asks for a yes to the offer exactly as it is now. */
export async function requestOfferApproval(
  { offerId, actor, now }: { offerId: string; actor: Actor; now: Date },
  repositories: {
    offers: OfferRepository;
    approvals: ApprovalRepository;
    actionLog: ActionLogRepository;
  }
): Promise<{ approvalId: string }> {
  const { snapshot, subject } = await offerToSend(repositories.offers, offerId, now);
  const expiresAt = new Date(now.getTime() + approvalLastsDays * 86_400_000).toISOString();

  return requestApproval(
    { name: `${snapshot.name} · versione ${snapshot.version}`, subject, expiresAt, actor },
    repositories
  );
}
