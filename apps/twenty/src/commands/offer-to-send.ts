import { romeDate } from '../domain/calendar-date';
import { DomainError } from '../domain/domain-error';
import { checkSendable } from '../domain/offer';
import { buildOfferSnapshot, offerSubject } from '../domain/offer-document';
import type { CurrentOffer, OfferRepository } from '../repositories/offer';

export async function requireOffer(offers: OfferRepository, id: string): Promise<CurrentOffer> {
  const offer = await offers.find(id);

  if (!offer) throw new DomainError('OFFER_NOT_FOUND', "L'offerta non esiste.");

  return offer;
}

/** The exact content the client would receive now, or a refusal that says what is missing. */
export async function offerToSend(offers: OfferRepository, offerId: string, now: Date) {
  const { offer, status, recipient, lines } = await requireOffer(offers, offerId);

  if (status !== 'DRAFT')
    throw new DomainError(
      'OFFER_NOT_DRAFT',
      "L'offerta è già stata inviata: per cambiarla crea una nuova versione."
    );

  if (!recipient)
    throw new DomainError(
      'OFFER_RECIPIENT_MISSING',
      "Indica nella trattativa un referente con l'indirizzo email."
    );

  checkSendable(lines);

  const snapshot = buildOfferSnapshot(
    { ...offer, validUntil: requireFutureDate(offer.validUntil, now) },
    lines
  );

  return { snapshot, recipient, subject: offerSubject({ snapshot, recipient }) };
}

function requireFutureDate(validUntil: string | null, now: Date): string {
  if (!validUntil || validUntil < romeDate(now))
    throw new DomainError(
      'OFFER_VALIDITY_MISSING',
      "Indica fino a quando vale l'offerta, con una data non ancora passata."
    );

  return validUntil;
}
