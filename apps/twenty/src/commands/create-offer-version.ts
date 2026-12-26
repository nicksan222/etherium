import type { Actor } from '../domain/actor';
import { DomainError } from '../domain/domain-error';
import type { ActionLogRepository } from '../repositories/action-log';
import type { OfferRepository } from '../repositories/offer';
import { requireOffer } from './offer-to-send';
import { requireDone, retryCommand } from './run-command';

/** Opens a sent offer for changes as its next version. The copy already sent stays as it is. */
export async function createOfferVersion(
  { offerId, actor }: { offerId: string; actor: Actor },
  { offers, actionLog }: { offers: OfferRepository; actionLog: ActionLogRepository }
): Promise<{ version: number }> {
  const { offer, status } = await requireOffer(offers, offerId);

  if (status !== 'SENT')
    throw new DomainError(
      'OFFER_NOT_SENT',
      "Una nuova versione serve solo per un'offerta inviata e non ancora accettata."
    );

  const version = offer.version + 1;

  const result = await retryCommand({
    command: 'offer.create-version',
    actor,
    subject: { type: 'offer', id: offerId },
    idempotencyKey: `offer:${offerId}:version-${version}:create`,
    actionLog,
    execute: () => offers.update(offerId, { status: 'DRAFT', version })
  });

  requireDone(result);

  return { version };
}
