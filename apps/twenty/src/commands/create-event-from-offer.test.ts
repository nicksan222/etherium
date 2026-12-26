import { beforeEach, expect, test } from 'vite-plus/test';

import { inMemoryEvent, taskItems } from '../__tests__/fakes/in-memory-event';
import { offerScenario } from '../__tests__/fakes/offer-scenario';
import { sellOffer, sendOffer } from '../__tests__/fakes/sold-offer';
import { calculateBudget } from '../domain/budget';
import type { BudgetLine } from '../domain/budget';
import { createEventFromOffer } from './create-event-from-offer';
import type { EventTarget } from './create-event-from-offer';

function scenarioWithEvent() {
  const event = inMemoryEvent();
  const offer = offerScenario();
  const opportunity = {
    id: 'opportunity-1',
    name: 'Matrimonio Rossi',
    eventDate: '2027-06-13' as string | null,
    expectedGuests: 95,
    eventType: 'Matrimonio',
    pointOfContactId: 'person-1',
    companyId: null,
    eventProjectId: null as string | null
  };

  event.items.push(...taskItems(3));

  return {
    ...event,
    ...offer,
    opportunity,
    opportunities: {
      find: async (id: string) => (id === opportunity.id ? opportunity : undefined),
      createFromEmail: () => Promise.reject(new Error('Not used here.')),
      async linkEvent(_id: string, eventProjectId: string) {
        opportunity.eventProjectId = eventProjectId;
      }
    }
  };
}

let scenario = scenarioWithEvent();

beforeEach(() => {
  scenario = scenarioWithEvent();
});

const newEvent: EventTarget = { kind: 'NEW', templateId: 'template-1' };

const createEvent = (target: EventTarget = newEvent) =>
  createEventFromOffer({ sentOfferId: 'sent-1', target, actor: scenario.actor }, scenario);

const totals = () => calculateBudget(scenario.rows.budgetLines as unknown[] as BudgetLine[], 0);

test('the event inherits the request, its client, the tasks and the net revenues', async () => {
  await sellOffer(scenario);

  expect(await createEvent()).toEqual({ eventProjectId: 'event-2' });
  expect(scenario.rows.events[1]).toMatchObject({
    sourceKey: 'sent-offer:sent-1:event',
    name: 'Matrimonio Rossi',
    eventDate: '2027-06-13',
    expectedGuests: 95,
    eventType: 'Matrimonio'
  });
  expect(scenario.rows.clients).toMatchObject([{ personId: 'person-1', sourceKey: 'event-2' }]);
  expect(scenario.rows.tasks).toHaveLength(3);
  expect(totals().revenues.amountMicros).toBe('9037500000');
  expect(scenario.opportunity.eventProjectId).toBe('event-2');
});

test('a double click makes one event', async () => {
  await sellOffer(scenario);

  const results = await Promise.allSettled([createEvent(), createEvent()]);

  expect(results.map(({ status }) => status)).toEqual(['fulfilled', 'rejected']);
  expect(scenario.rows.events).toHaveLength(2);
});

test('repeating a run that stopped halfway completes the same event', async () => {
  await sellOffer(scenario);
  scenario.failures.afterTasks = 1;
  await expect(createEvent()).rejects.toThrow('offline');
  scenario.failures.afterTasks = undefined;

  expect(await createEvent()).toEqual({ eventProjectId: 'event-2' });
  expect(scenario.rows).toMatchObject({ events: { length: 2 }, tasks: { length: 3 } });
});

test('a run that stopped on one event cannot go on with another', async () => {
  await sellOffer(scenario);

  const { linkEvent } = scenario.opportunities;

  scenario.opportunities.linkEvent = () => Promise.reject(new Error('offline'));
  await expect(createEvent({ kind: 'EXISTING', eventProjectId: 'event-1' })).rejects.toThrow(
    'offline'
  );
  scenario.opportunities.linkEvent = linkEvent;

  await expect(createEvent()).rejects.toMatchObject({
    code: 'EVENT_ALREADY_STARTED',
    message: expect.stringContaining('«Festa»')
  });
  expect(scenario.rows.events).toHaveLength(1);

  scenario.rows.events.length = 0;
  await expect(createEvent()).rejects.toMatchObject({
    message: expect.stringContaining('cestino')
  });
});

test('a new event that stopped halfway keeps the offer', async () => {
  await sellOffer(scenario);
  scenario.failures.afterTasks = 1;
  await expect(createEvent()).rejects.toThrow('offline');

  await expect(createEvent({ kind: 'EXISTING', eventProjectId: 'event-1' })).rejects.toMatchObject({
    code: 'EVENT_ALREADY_STARTED'
  });
});

test('a second request joins an event and adds only its own revenues', async () => {
  await sellOffer(scenario);

  expect(await createEvent({ kind: 'EXISTING', eventProjectId: 'event-1' })).toEqual({
    eventProjectId: 'event-1'
  });
  expect(scenario.rows).toMatchObject({
    events: { length: 1 },
    tasks: { length: 0 },
    clients: { length: 0 },
    budgetLines: [{ eventProjectId: 'event-1' }, { eventProjectId: 'event-1' }]
  });
});

test('refuses an offer nobody accepted, or changed after it was accepted', async () => {
  await sendOffer(scenario);
  await expect(createEvent()).rejects.toMatchObject({ code: 'OFFER_NOT_ACCEPTED' });

  Object.assign(scenario.copies[0]!, { acceptedAt: '2027-02-02T09:00:00Z', recipient: 'x' });
  await expect(createEvent()).rejects.toMatchObject({ code: 'OFFER_CONTENT_CHANGED' });
});

test('creates nothing without a date, a usable template, the event or the request', async () => {
  await sellOffer(scenario);
  scenario.opportunity.eventDate = null;
  await expect(createEvent()).rejects.toMatchObject({ code: 'EVENT_DATE_MISSING' });

  scenario.opportunity.eventDate = '2027-06-13';
  scenario.items.length = 0;
  await expect(createEvent()).rejects.toMatchObject({ code: 'TEMPLATE_EMPTY' });

  await expect(createEvent({ kind: 'EXISTING', eventProjectId: 'missing' })).rejects.toMatchObject({
    code: 'EVENT_NOT_FOUND'
  });

  scenario.current.opportunityId = null;
  await expect(createEvent()).rejects.toMatchObject({ code: 'OPPORTUNITY_MISSING' });
  expect(scenario.rows).toMatchObject({ events: { length: 1 }, budgetLines: { length: 0 } });
});
