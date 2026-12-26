import type { Member } from '../domain/actor';
import { findOpen } from '../domain/approval';
import { DomainError } from '../domain/domain-error';
import { fingerprint } from '../domain/fingerprint';
import { renderOfferDocument } from '../domain/offer-document';
import type { ActionLogRepository } from '../repositories/action-log';
import type { ApprovalRepository } from '../repositories/approval';
import type { OfferRepository } from '../repositories/offer';
import type { SentOfferRepository } from '../repositories/sent-offer';
import { consumeApproval } from './consume-approval';
import { offerToSend, requireOffer } from './offer-to-send';
import { requireDone, retryCommand } from './run-command';

type Repositories = {
  offers: OfferRepository;
  sentOffers: SentOfferRepository;
  approvals: ApprovalRepository;
  actionLog: ActionLogRepository;
};

/**
 * Uses the approval of the offer and keeps an exact copy of it with its document. The person then
 * sends the document from their own mailbox: nothing here writes to the client.
 */
export async function freezeOffer(
  input: { offerId: string; actor: Member; now: Date },
  repositories: Repositories
): Promise<{ sentOfferId: string }> {
  const { offerId, actor } = input;
  const { offer } = await requireOffer(repositories.offers, offerId);

  const result = await retryCommand({
    command: 'offer.freeze',
    actor,
    subject: { type: 'offer', id: offerId },
    idempotencyKey: `offer:${offerId}:version-${offer.version}:freeze`,
    actionLog: repositories.actionLog,
    execute: () => copyOffer(input, offer.version, repositories)
  });

  return { sentOfferId: requireDone(result) };
}

async function copyOffer(
  { offerId, actor, now }: Parameters<typeof freezeOffer>[0],
  version: number,
  { offers, sentOffers, approvals, actionLog }: Repositories
): Promise<string> {
  const { snapshot, recipient, subject } = await offerToSend(offers, offerId, now);
  const contentFingerprint = fingerprint(subject);
  const earlierCopy = await sentOffers.findCopy(offerId, version);

  // An earlier attempt stopped between the copy and the status, which is all that is left to do.
  if (earlierCopy) {
    await offers.update(offerId, { status: 'SENT' });

    if (earlierCopy.fingerprint !== contentFingerprint)
      throw new DomainError(
        'OFFER_CHANGED_AFTER_COPY',
        'La copia di questa versione era già pronta e l’offerta è cambiata dopo. Crea una nuova versione.'
      );

    return earlierCopy.id;
  }

  const approval =
    findOpen(await approvals.findByFingerprint(contentFingerprint), now, ['VALID']) ??
    (await approvals.findLatest(offerId));

  if (!approval)
    throw new DomainError('APPROVAL_MISSING', "Chiedi prima l'approvazione dell'offerta.");

  // Changes nothing, but stops whoever may not change the offer before the approval is used.
  await offers.update(offerId, { status: 'DRAFT' });

  // Uploaded first: an unused file does no harm, a used approval without its copy would.
  const document = await sentOffers.uploadDocument(
    renderOfferDocument(snapshot, recipient),
    `offerta-versione-${snapshot.version}.html`
  );

  await consumeApproval({ approvalId: approval.id, subject, actor, now }, { approvals, actionLog });

  const { id } = await sentOffers.create({
    snapshot,
    recipient,
    document,
    fingerprint: contentFingerprint,
    sentAt: now.toISOString(),
    sentByMemberId: actor.memberId
  });

  await offers.update(offerId, { status: 'SENT' });

  return id;
}
