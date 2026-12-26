import { beforeEach, expect, test } from 'vite-plus/test';

import { offerScenario } from '../__tests__/fakes/offer-scenario';
import { sellOffer, sendOffer } from '../__tests__/fakes/sold-offer';
import { createOfferVersion } from './create-offer-version';

let scenario = offerScenario();

beforeEach(() => {
  scenario = offerScenario();
});

const createVersion = () => createOfferVersion({ offerId: 'offer-1', ...scenario }, scenario);

test('opens the next version and leaves the sent copy as it was', async () => {
  await sendOffer(scenario);

  const copy = structuredClone(scenario.copies[0]);

  expect(await createVersion()).toEqual({ version: 2 });

  scenario.current.lines[0]!.quantity = '80';

  expect(scenario.current).toMatchObject({ status: 'DRAFT', offer: { version: 2 } });
  expect(scenario.copies).toEqual([copy]);

  await sendOffer(scenario);

  expect(scenario.copies).toMatchObject([{ version: 1 }, { version: 2 }]);
});

test('refuses a draft, which can be changed as it is, and an accepted offer', async () => {
  await expect(createVersion()).rejects.toMatchObject({ code: 'OFFER_NOT_SENT' });
  await sellOffer(scenario);
  await expect(createVersion()).rejects.toMatchObject({ code: 'OFFER_NOT_SENT' });
});
