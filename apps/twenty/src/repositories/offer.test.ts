import { expect, test } from 'vite-plus/test';

import { graphqlServer, page } from '../__tests__/fakes/graphql-server';
import { offerRepository } from './offer';

const offer = {
  id: 'offer-1',
  name: 'Matrimonio Rossi',
  version: 2,
  status: 'DRAFT',
  validUntil: '2027-03-31',
  terms: 'Caparra',
  opportunityId: 'opportunity-1',
  opportunity: { pointOfContact: { emails: { primaryEmail: 'giulia@example.com' } } }
};

const line = {
  description: 'Banchetto',
  quantity: 95,
  vatRate: 'VAT_10',
  unitPrice: { amountMicros: 82_500_000, currencyCode: 'EUR' }
};

const read = (...answers: object[]) =>
  offerRepository(graphqlServer(...answers).client).find('offer-1');

test('reads the offer, the address of its client and every line in order', async () => {
  const answer = await read(
    page('offers', [offer]),
    page('offerLines', [line], 'next'),
    page('offerLines', [{ ...line, description: 'Fiori', quantity: null }])
  );

  expect(answer).toEqual({
    offer: {
      id: 'offer-1',
      name: 'Matrimonio Rossi',
      version: 2,
      validUntil: '2027-03-31',
      terms: 'Caparra'
    },
    status: 'DRAFT',
    opportunityId: 'opportunity-1',
    recipient: 'giulia@example.com',
    lines: [
      {
        description: 'Banchetto',
        quantity: '95',
        unitPrice: { amountMicros: '82500000', currencyCode: 'EUR' },
        vatRate: '10',
        position: 0
      },
      expect.objectContaining({ description: 'Fiori', quantity: '0', position: 1 })
    ]
  });
});

test('an offer may still miss almost everything, or not be there', async () => {
  expect(
    await read(page('offers', [{ id: 'offer-1', status: 'DRAFT' }]), page('offerLines', []))
  ).toEqual({
    offer: { id: 'offer-1', name: '', version: 1, validUntil: null, terms: '' },
    status: 'DRAFT',
    opportunityId: null,
    recipient: null,
    lines: []
  });
  expect(await read(page('offers', []))).toBeUndefined();
});

test.each([{ vatRate: null }, { unitPrice: { amountMicros: null, currencyCode: null } }])(
  'names a line with %j instead of guessing',
  async (missing) => {
    await expect(
      read(page('offers', [offer]), page('offerLines', [{ ...line, ...missing }]))
    ).rejects.toMatchObject({
      code: 'OFFER_LINE_INCOMPLETE',
      message: expect.stringContaining('«Banchetto»')
    });
  }
);

test('writes status and version', async () => {
  const { client, requests } = graphqlServer({ data: { updateOffer: { id: 'offer-1' } } });

  await offerRepository(client).update('offer-1', { status: 'DRAFT', version: 3 });

  expect(requests[0]?.variables).toEqual({ v1: 'offer-1', v2: { status: 'DRAFT', version: 3 } });
});
