import { describe, expect, test } from 'vite-plus/test';

import { checkAcceptance } from './acceptance';
import type { SentOffer } from './acceptance';
import { DomainError } from './domain-error';
import { fingerprint } from './fingerprint';
import { buildOfferSnapshot, offerSubject } from './offer-document';

const validUntil = '2027-06-30';

const recipient = 'anna@example.com';

const unitPrice = { amountMicros: '82500000', currencyCode: 'EUR' } as const;

const snapshot = buildOfferSnapshot(
  { id: '33333333-3333-4333-8333-333333333333', name: 'Gala', version: 1, validUntil, terms: '' },
  [{ description: 'Cena', quantity: '95', unitPrice, vatRate: '10', position: 1 }]
);

const sentOffer: SentOffer = {
  fingerprint: fingerprint(offerSubject({ snapshot, recipient })),
  version: 1,
  latestVersion: 1,
  validUntil,
  recipient,
  snapshot,
  acceptedAt: null
};

const acceptance = {
  sentOffer,
  evidence: 'Email del 12 giugno',
  acceptedByName: 'Anna Rossi',
  today: '2027-06-12'
};

const changedOffer = (changes: Partial<SentOffer>) => ({ sentOffer: { ...sentOffer, ...changes } });

describe('checkAcceptance', () => {
  test.each(['2027-06-12', validUntil])('accepts a valid offer on %s', (today) => {
    expect(() => checkAcceptance({ ...acceptance, today })).not.toThrow();
  });

  test('accepts a snapshot whose keys the database has reordered', () => {
    const reordered = Object.fromEntries(Object.entries(snapshot).toReversed()) as typeof snapshot;

    expect(() =>
      checkAcceptance({ ...acceptance, ...changedOffer({ snapshot: reordered }) })
    ).not.toThrow();
  });

  test.each<[string, string, Partial<typeof acceptance>]>([
    [
      'a second acceptance',
      'OFFER_ALREADY_ACCEPTED',
      changedOffer({ acceptedAt: '2027-06-11T10:00:00Z' })
    ],
    ['a superseded version', 'OFFER_VERSION_SUPERSEDED', changedOffer({ latestVersion: 2 })],
    ['the day after the last valid one', 'OFFER_EXPIRED', { today: '2027-07-01' }],
    ['blank evidence', 'ACCEPTANCE_EVIDENCE_MISSING', { evidence: ' \n' }],
    ['a blank name', 'ACCEPTANCE_NAME_MISSING', { acceptedByName: ' ' }],
    [
      'a snapshot an administrator changed by hand',
      'OFFER_CONTENT_CHANGED',
      changedOffer({ snapshot: { ...snapshot, terms: 'Senza acconto' } })
    ],
    [
      'a recipient an administrator changed by hand',
      'OFFER_CONTENT_CHANGED',
      changedOffer({ recipient: 'altra@example.com' })
    ],
    [
      'an expired offer an administrator extended by hand',
      'OFFER_CONTENT_CHANGED',
      { ...changedOffer({ validUntil: '2027-12-31' }), today: '2027-07-01' }
    ],
    [
      'an old version an administrator renumbered by hand',
      'OFFER_CONTENT_CHANGED',
      changedOffer({ version: 2, latestVersion: 2 })
    ]
  ])('refuses %s', (_, code, changes) => {
    const accept = () => checkAcceptance({ ...acceptance, ...changes });

    expect(accept).toThrow(DomainError);
    expect(accept).toThrow(expect.objectContaining({ code }));
  });
});
