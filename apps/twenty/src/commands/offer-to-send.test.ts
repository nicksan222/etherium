import { beforeEach, expect, test } from 'vite-plus/test';

import { offerScenario } from '../__tests__/fakes/offer-scenario';
import { offerToSend } from './offer-to-send';

let scenario = offerScenario();

beforeEach(() => {
  scenario = offerScenario();
});

const read = (offerId = 'offer-1') => offerToSend(scenario.offers, offerId, scenario.now);

test('gives what the client would receive, with the total to approve', async () => {
  expect(await read()).toMatchObject({
    recipient: 'giulia@example.com',
    snapshot: { version: 1, totals: { net: { amountMicros: '9037500000' } } },
    subject: { subjectId: 'offer-1', amountMicros: '10085250000' }
  });
});

test('an offer is valid until its last day included', async () => {
  scenario.current.offer.validUntil = '2027-02-01';

  expect(await read()).toMatchObject({ snapshot: { validUntil: '2027-02-01' } });
});

test.each<[string, (current: typeof scenario.current) => void]>([
  ['OFFER_NOT_DRAFT', (current) => (current.status = 'SENT')],
  ['OFFER_RECIPIENT_MISSING', (current) => (current.recipient = null)],
  ['OFFER_EMPTY', (current) => (current.lines = [])],
  ['OFFER_VALIDITY_MISSING', (current) => (current.offer.validUntil = null)],
  ['OFFER_VALIDITY_MISSING', (current) => (current.offer.validUntil = '2027-01-31')]
])('refuses with %s', async (code, change) => {
  change(scenario.current);

  await expect(read()).rejects.toMatchObject({ code });
});

test('refuses an offer that does not exist', async () => {
  await expect(read('offer-2')).rejects.toMatchObject({ code: 'OFFER_NOT_FOUND' });
});
