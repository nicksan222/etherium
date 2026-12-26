import { DomainError } from './domain-error';
import { fingerprint } from './fingerprint';
import { offerSubject } from './offer-document';
import type { OfferSnapshot } from './offer-document';

export type SentOffer = {
  fingerprint: string;
  version: number;
  latestVersion: number;
  /** The last valid day, as `YYYY-MM-DD`. */
  validUntil: string;
  recipient: string;
  snapshot: OfferSnapshot;
  acceptedAt: string | null;
};

/** Refuses to record an acceptance that is not proven, or not of what the client received. */
export function checkAcceptance({
  sentOffer,
  evidence,
  acceptedByName,
  today
}: {
  sentOffer: SentOffer;
  evidence: string;
  acceptedByName: string;
  today: string;
}): void {
  if (sentOffer.acceptedAt !== null)
    throw new DomainError('OFFER_ALREADY_ACCEPTED', "L'offerta è già stata accettata.");

  if (sentOffer.latestVersion > sentOffer.version)
    throw new DomainError(
      'OFFER_VERSION_SUPERSEDED',
      `La versione ${sentOffer.version} è superata: esiste la versione ${sentOffer.latestVersion}.`
    );

  if (today > sentOffer.validUntil)
    throw new DomainError(
      'OFFER_EXPIRED',
      "L'offerta è scaduta: invia una nuova versione con una nuova scadenza."
    );

  if (!evidence.trim())
    throw new DomainError(
      'ACCEPTANCE_EVIDENCE_MISSING',
      "Indica la prova dell'accettazione, per esempio l'email del cliente."
    );

  if (!acceptedByName.trim())
    throw new DomainError('ACCEPTANCE_NAME_MISSING', "Indica chi ha accettato l'offerta.");

  checkAsSent(sentOffer);
}

/** The expiry and the version are also stored outside the snapshot, where the fingerprint misses them. */
export function checkAsSent(sentOffer: SentOffer): void {
  const { snapshot, validUntil, version } = sentOffer;

  const isAsSent =
    snapshot.validUntil === validUntil &&
    snapshot.version === version &&
    fingerprint(offerSubject(sentOffer)) === sentOffer.fingerprint;

  if (!isAsSent)
    throw new DomainError(
      'OFFER_CONTENT_CHANGED',
      "L'offerta è stata modificata dopo l'invio: invia una nuova versione al cliente."
    );
}
