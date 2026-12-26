import { beforeEach, expect, test } from 'vite-plus/test';

import { approveOffer } from '../__tests__/fakes/approved-offer';
import { offerScenario } from '../__tests__/fakes/offer-scenario';
import { freezeOffer } from './freeze-offer';
import { requestOfferApproval } from './request-offer-approval';

let scenario = offerScenario();

beforeEach(async () => {
  scenario = offerScenario();
  await approveOffer(scenario);
});

const freeze = () => freezeOffer({ offerId: 'offer-1', ...scenario }, scenario);

test('keeps an exact copy with its document and marks the offer as sent', async () => {
  expect(await freeze()).toEqual({ sentOfferId: 'sent-1' });
  expect(scenario.copies).toMatchObject([
    {
      recipient: 'giulia@example.com',
      sentByMemberId: 'member-1',
      snapshot: { lines: [{ description: 'Banchetto' }, { description: 'Allestimento' }] },
      html: expect.stringContaining('10.085,25 €')
    }
  ]);
  expect(scenario.current.status).toBe('SENT');
  expect(scenario.approvals.records).toMatchObject([{ status: 'USED' }]);
});

test('a price changed after the approval leaves no copy behind', async () => {
  scenario.current.lines[0]!.unitPrice.amountMicros = '82510000';

  await expect(freeze()).rejects.toMatchObject({ code: 'APPROVAL_CONTENT_CHANGED' });
  expect(scenario.copies).toEqual([]);
  expect(scenario.current.status).toBe('DRAFT');
});

test('a double click sends once', async () => {
  const results = await Promise.allSettled([freeze(), freeze()]);

  expect(results).toMatchObject([
    { status: 'fulfilled' },
    { status: 'rejected', reason: { code: 'IN_PROGRESS' } }
  ]);
  expect(scenario.copies).toHaveLength(1);
});

test('uses the approval of this content, even when another was asked for later', async () => {
  const price = scenario.current.lines[0]!.unitPrice;

  price.amountMicros = '90000000';
  await requestOfferApproval({ offerId: 'offer-1', ...scenario }, scenario);
  price.amountMicros = '82500000';

  expect(await freeze()).toEqual({ sentOfferId: 'sent-1' });
  expect(scenario.approvals.records).toMatchObject([{ status: 'USED' }, { status: 'REQUESTED' }]);
});

test('needs an approval', async () => {
  scenario.approvals.records.length = 0;

  await expect(freeze()).rejects.toMatchObject({ code: 'APPROVAL_MISSING' });
});

/** The copy exists, and the offer does not know it yet. */
async function stopBeforeSent(): Promise<void> {
  const { update } = scenario.offers;

  scenario.offers.update = (id, change) =>
    change.status === 'SENT' ? Promise.reject(new Error('offline')) : update(id, change);
  await expect(freeze()).rejects.toThrow('offline');
  scenario.offers.update = update;
}

test('finishes an attempt that stopped before marking the offer as sent', async () => {
  await stopBeforeSent();

  expect(await freeze()).toEqual({ sentOfferId: 'sent-1' });
  expect(scenario.copies).toHaveLength(1);
  expect(scenario.current.status).toBe('SENT');
});

test('an offer changed after its copy was made needs a new version', async () => {
  await stopBeforeSent();
  scenario.current.lines[0]!.unitPrice.amountMicros = '90000000';

  await expect(freeze()).rejects.toMatchObject({ code: 'OFFER_CHANGED_AFTER_COPY' });
  // Sent, because that is what opens the next version.
  expect(scenario.current.status).toBe('SENT');
  expect(scenario.copies).toHaveLength(1);
});

test('whoever may not change the offer uses no approval', async () => {
  scenario.offers.update = () => Promise.reject(new Error('forbidden'));

  await expect(freeze()).rejects.toThrow('forbidden');
  expect(scenario.approvals.records).toMatchObject([{ status: 'VALID' }]);
  expect(scenario.copies).toEqual([]);
});
