import { expect, test } from 'vite-plus/test';

import { offerScenario } from '../__tests__/fakes/offer-scenario';
import { requestOfferApproval } from './request-offer-approval';

test('asks for a yes to the offer as it is now, for one week', async () => {
  const scenario = offerScenario();

  await requestOfferApproval({ offerId: 'offer-1', ...scenario }, scenario);

  expect(scenario.approvals.records).toMatchObject([
    {
      name: 'Matrimonio Rossi · versione 1',
      expiresAt: '2027-02-08T09:00:00.000Z',
      subject: { amountMicros: '10085250000', recipient: 'giulia@example.com' }
    }
  ]);
});
