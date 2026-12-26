import { approve } from 'src/commands/approve';
import { requestOfferApproval } from 'src/commands/request-offer-approval';

import type { offerScenario } from './offer-scenario';

type Scenario = ReturnType<typeof offerScenario>;

export async function approveOffer(scenario: Scenario): Promise<void> {
  // Approvals are checked against the real clock when given, and against `now` when used.
  const { approvalId } = await requestOfferApproval({ offerId: 'offer-1', ...scenario }, scenario);

  scenario.approvals.records.at(-1)!.expiresAt = '2999-01-01T00:00:00Z';
  await approve({ approvalId, actor: scenario.actor }, scenario);
}
