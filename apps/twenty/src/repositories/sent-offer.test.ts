import { expect, test } from 'vite-plus/test';

import { duplicate, graphqlServer, page } from '../__tests__/fakes/graphql-server';
import { buildOfferSnapshot } from '../domain/offer-document';
import { sentOfferRepository } from './sent-offer';

const snapshot = buildOfferSnapshot(
  { id: 'offer-1', name: 'Matrimonio Rossi', version: 2, validUntil: '2027-03-31', terms: '' },
  []
);

const copy = {
  snapshot,
  fingerprint: 'abc',
  recipient: 'giulia@example.com',
  sentAt: '2027-02-01T09:00:00.000Z',
  sentByMemberId: 'member-1',
  document: { fileId: 'file-1', label: 'offerta.html' }
};

function repository(...answers: object[]) {
  const { client, requests } = graphqlServer(...answers);
  const uploads: object[] = [];

  const files = {
    async uploadFile(file: object) {
      uploads.push(file);

      return { id: 'file-1', path: '', size: 0, createdAt: '', url: '' };
    }
  };

  return { sentOffers: sentOfferRepository('field-1', client, files), requests, uploads };
}

test('stores the document in the field of the copy', async () => {
  const { sentOffers, uploads } = repository();

  expect(await sentOffers.uploadDocument('<p>è</p>', 'offerta.html')).toEqual(copy.document);
  expect(uploads).toEqual([
    {
      fileBuffer: Buffer.from('<p>è</p>'),
      filename: 'offerta.html',
      fieldMetadataUniversalIdentifier: 'field-1'
    }
  ]);
});

test('keeps one copy for each version', async () => {
  const { sentOffers, requests } = repository(
    { data: { createSentOffer: { id: 'sent-1' } } },
    duplicate,
    page('sentOffers', [{ id: 'sent-1' }])
  );

  expect(await sentOffers.create(copy)).toEqual({ id: 'sent-1', created: true });
  expect(await sentOffers.create(copy)).toEqual({ id: 'sent-1', created: false });
  expect(requests[0]?.variables).toEqual({
    v1: {
      ...copy,
      name: 'Matrimonio Rossi · versione 2',
      offerId: 'offer-1',
      version: 2,
      validUntil: '2027-03-31',
      document: [copy.document]
    }
  });
});

test('reads a copy with the latest version of its offer', async () => {
  const node = {
    fingerprint: 'abc',
    version: 2,
    validUntil: '2027-03-31',
    recipient: 'giulia@example.com',
    snapshot,
    offer: { version: 3, opportunityId: 'opportunity-1' }
  };
  const { sentOffers } = repository(
    page('sentOffers', [node]),
    page('sentOffers', [{ snapshot }]),
    page('sentOffers', [])
  );

  expect(await sentOffers.find('sent-1')).toEqual({
    opportunityId: 'opportunity-1',
    sentOffer: {
      fingerprint: 'abc',
      version: 2,
      latestVersion: 3,
      validUntil: '2027-03-31',
      recipient: 'giulia@example.com',
      snapshot,
      acceptedAt: null
    }
  });
  expect(await sentOffers.find('sent-2')).toMatchObject({
    opportunityId: null,
    sentOffer: { fingerprint: '', version: 0, latestVersion: 0 }
  });
  expect(await sentOffers.find('sent-3')).toBeUndefined();
});

test('writes the acceptance', async () => {
  const { sentOffers, requests } = repository({ data: { updateSentOffer: { id: 'sent-1' } } });
  const acceptance = {
    acceptedAt: '2027-02-03T09:00:00.000Z',
    acceptedByName: 'Giulia',
    acceptanceEvidence: 'Email',
    recordedByMemberId: 'member-1'
  };

  await sentOffers.accept('sent-1', acceptance);

  expect(requests[0]?.variables).toEqual({ v1: 'sent-1', v2: acceptance });
});
