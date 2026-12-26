import { beforeEach, expect, test } from 'vite-plus/test';

import { offerScenario } from '../__tests__/fakes/offer-scenario';
import { sendOffer } from '../__tests__/fakes/sold-offer';
import { acceptOffer } from './accept-offer';
import { createOfferVersion } from './create-offer-version';

let scenario = offerScenario();

let sentOfferId = '';

beforeEach(async () => {
  scenario = offerScenario();
  sentOfferId = await sendOffer(scenario);
});

const accept = (change: Partial<Parameters<typeof acceptOffer>[0]> = {}) =>
  acceptOffer(
    { sentOfferId, acceptedByName: ' Giulia ', evidence: 'Email', ...scenario, ...change },
    scenario
  );

test('records who accepted, the proof and who recorded it', async () => {
  await accept();

  expect(scenario.copies).toMatchObject([
    {
      acceptedAt: '2027-02-01T09:00:00.000Z',
      acceptedByName: 'Giulia',
      acceptanceEvidence: 'Email',
      recordedByMemberId: 'member-1'
    }
  ]);
  expect(scenario.current.status).toBe('ACCEPTED');
});

test('refuses the version before the last, an expired offer and a missing proof', async () => {
  await expect(accept({ evidence: ' ' })).rejects.toMatchObject({
    code: 'ACCEPTANCE_EVIDENCE_MISSING'
  });
  await expect(accept({ now: new Date('2027-03-31T22:00:00Z') })).rejects.toMatchObject({
    code: 'OFFER_EXPIRED'
  });
  await createOfferVersion({ offerId: 'offer-1', ...scenario }, scenario);
  await expect(accept()).rejects.toMatchObject({ code: 'OFFER_VERSION_SUPERSEDED' });
});

test('refuses a copy an administrator changed by hand', async () => {
  scenario.copies[0]!.snapshot.lines[0]!.quantity = '94';

  await expect(accept()).rejects.toMatchObject({ code: 'OFFER_CONTENT_CHANGED' });
  expect(scenario.current.status).toBe('SENT');
});

test('refuses a copy that does not exist and a second acceptance', async () => {
  await expect(accept({ sentOfferId: 'missing' })).rejects.toMatchObject({
    code: 'SENT_OFFER_NOT_FOUND'
  });
  await accept();
  await expect(accept()).rejects.toMatchObject({ code: 'OFFER_ALREADY_ACCEPTED' });
});
