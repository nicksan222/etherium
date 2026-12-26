import { acceptOffer } from 'src/commands/accept-offer';
import { freezeOffer } from 'src/commands/freeze-offer';

import { approveOffer } from './approved-offer';
import type { offerScenario } from './offer-scenario';

type Scenario = ReturnType<typeof offerScenario>;

export async function sendOffer(scenario: Scenario): Promise<string> {
  await approveOffer(scenario);

  const { sentOfferId } = await freezeOffer({ offerId: 'offer-1', ...scenario }, scenario);

  return sentOfferId;
}

export async function sellOffer(scenario: Scenario): Promise<string> {
  const sentOfferId = await sendOffer(scenario);

  await acceptOffer(
    { sentOfferId, acceptedByName: 'Giulia', evidence: 'Email del 3 febbraio', ...scenario },
    scenario
  );

  return sentOfferId;
}
