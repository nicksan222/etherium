import { checkAcceptance } from '../domain/acceptance';
import type { Member } from '../domain/actor';
import { romeDate } from '../domain/calendar-date';
import { DomainError } from '../domain/domain-error';
import type { ActionLogRepository } from '../repositories/action-log';
import type { OfferRepository } from '../repositories/offer';
import type { SentOfferRepository } from '../repositories/sent-offer';
import { requireDone, retryCommand } from './run-command';

type Acceptance = {
  sentOfferId: string;
  acceptedByName: string;
  evidence: string;
  actor: Member;
  now: Date;
};

type Repositories = {
  offers: OfferRepository;
  sentOffers: SentOfferRepository;
  actionLog: ActionLogRepository;
};

/** Records that the client accepted exactly what they received, and how we know. */
export async function acceptOffer(
  { sentOfferId, acceptedByName, evidence, actor, now }: Acceptance,
  { offers, sentOffers, actionLog }: Repositories
): Promise<void> {
  const { sentOffer } = await requireSentOffer(sentOffers, sentOfferId);

  checkAcceptance({ sentOffer, evidence, acceptedByName, today: romeDate(now) });

  const result = await retryCommand({
    command: 'offer.accept',
    actor,
    subject: { type: 'sentOffer', id: sentOfferId },
    idempotencyKey: `sent-offer:${sentOfferId}:accept`,
    actionLog,
    async execute() {
      // The offer first: if this stops here, the copy is still open and accepting it again works.
      await offers.update(sentOffer.snapshot.offerId, { status: 'ACCEPTED' });
      await sentOffers.accept(sentOfferId, {
        acceptedAt: now.toISOString(),
        acceptedByName: acceptedByName.trim(),
        acceptanceEvidence: evidence.trim(),
        recordedByMemberId: actor.memberId
      });
    }
  });

  requireDone(result);
}

export async function requireSentOffer(sentOffers: SentOfferRepository, id: string) {
  const found = await sentOffers.find(id);

  if (!found) throw new DomainError('SENT_OFFER_NOT_FOUND', "L'offerta inviata non esiste.");

  return found;
}
