import { checkAsSent } from '../domain/acceptance';
import type { Actor } from '../domain/actor';
import { DomainError } from '../domain/domain-error';
import type { OfferSnapshot } from '../domain/offer-document';
import { planTemplate } from '../domain/template';
import type { OpportunityRepository } from '../repositories/opportunity';
import type { SentOfferRepository } from '../repositories/sent-offer';
import { requireSentOffer } from './accept-offer';
import { applyTemplate, requireEvent, requireTemplateItems } from './apply-template';
import type { TemplateRepositories } from './apply-template';
import { requireDone, retryCommand } from './run-command';

export type EventTarget =
  | { kind: 'NEW'; templateId: string }
  | { kind: 'EXISTING'; eventProjectId: string };

type Repositories = TemplateRepositories & {
  sentOffers: SentOfferRepository;
  opportunities: OpportunityRepository;
};

type Opportunity = NonNullable<Awaited<ReturnType<OpportunityRepository['find']>>>;

/**
 * Turns an accepted offer into an event with its client, tasks and revenues, or adds its revenues
 * to an event that exists. Each record has its own key, so an interrupted run can be repeated.
 */
export async function createEventFromOffer(
  input: { sentOfferId: string; target: EventTarget; actor: Actor },
  repositories: Repositories
): Promise<{ eventProjectId: string }> {
  const { sentOfferId, target, actor } = input;
  const { sentOffers, opportunities, actionLog } = repositories;
  const { sentOffer, opportunityId } = await requireSentOffer(sentOffers, sentOfferId);

  if (sentOffer.acceptedAt === null)
    throw new DomainError('OFFER_NOT_ACCEPTED', "Registra prima l'accettazione dell'offerta.");

  checkAsSent(sentOffer);

  const opportunity = opportunityId ? await opportunities.find(opportunityId) : undefined;

  if (!opportunity)
    throw new DomainError('OPPORTUNITY_MISSING', "L'offerta non è collegata a una trattativa.");

  const result = await retryCommand({
    command: 'offer.create-event',
    actor,
    subject: { type: 'sentOffer', id: sentOfferId },
    idempotencyKey: eventKey(sentOfferId),
    actionLog,
    async execute() {
      await refuseAnotherEvent(input, repositories);

      const eventProjectId =
        target.kind === 'NEW'
          ? await createEvent(input, target.templateId, opportunity, repositories)
          : (await requireEvent(repositories.events, target.eventProjectId)).id;

      await addRevenues(eventProjectId, sentOfferId, sentOffer.snapshot, repositories);
      await opportunities.linkEvent(opportunity.id, eventProjectId);

      return eventProjectId;
    }
  });

  return { eventProjectId: requireDone(result) };
}

const eventKey = (sentOfferId: string) => `sent-offer:${sentOfferId}:event`;

const lineKey = (sentOfferId: string, position: number) =>
  `sent-offer:${sentOfferId}:line-${position}`;

/** An attempt that stopped halfway left something on an event, and only that event can go on. */
async function refuseAnotherEvent(
  { sentOfferId, target }: { sentOfferId: string; target: EventTarget },
  { events, eventPlan }: Repositories
): Promise<void> {
  const created = await events.findBySourceKey(eventKey(sentOfferId));
  const startedId = (await eventPlan.findEventOfLine(lineKey(sentOfferId, 1))) ?? created?.id;
  const chosenId = target.kind === 'NEW' ? created?.id : target.eventProjectId;

  if (!startedId || startedId === chosenId) return;

  const started = await events.find(startedId);

  throw new DomainError(
    'EVENT_ALREADY_STARTED',
    started
      ? `Un tentativo precedente si è fermato sull’evento «${started.name}». Riprova con quello.`
      : 'Un tentativo precedente si è fermato su un evento che ora è nel cestino. Ripristinalo e riprova con quello.'
  );
}

async function createEvent(
  { sentOfferId, actor }: { sentOfferId: string; actor: Actor },
  templateId: string,
  opportunity: Opportunity,
  repositories: Repositories
): Promise<string> {
  const { name, eventDate, expectedGuests, eventType, pointOfContactId, companyId } = opportunity;

  if (!eventDate)
    throw new DomainError('EVENT_DATE_MISSING', "Indica nella trattativa la data dell'evento.");

  const { events, templates } = repositories;

  // Checked before anything exists, so a wrong template leaves no half-made event behind.
  planTemplate({
    eventProjectId: '',
    eventDate,
    items: await requireTemplateItems(templates, templateId)
  });

  const sourceKey = eventKey(sentOfferId);
  const event = await events.create({ sourceKey, name, eventDate, expectedGuests, eventType });

  await events.setClient(event.id, { personId: pointOfContactId, companyId });
  await applyTemplate({ eventProjectId: event.id, templateId, actor }, repositories);

  return event.id;
}

/** Net of VAT, which is not revenue. Fixed, because the client accepted this very amount. */
async function addRevenues(
  eventProjectId: string,
  sentOfferId: string,
  { lines }: OfferSnapshot,
  { eventPlan }: Repositories
): Promise<void> {
  for (const [index, { description, net }] of lines.entries())
    await eventPlan.createBudgetLine(eventProjectId, {
      sourceKey: lineKey(sentOfferId, index + 1),
      name: description,
      source: 'Offerta accettata',
      direction: 'REVENUE',
      basis: 'FIXED',
      plannedAmount: net
    });
}
