/**
 * Fills a development server with invented data: two templates, a venue and a wedding offer ready
 * for approval. Run `bun apps/twenty/scripts/seed-demo.ts` with `TWENTY_API_URL` and
 * `TWENTY_API_KEY` of the server; it refuses any server that is not on this machine.
 */
import { CoreApiClient } from 'twenty-client-sdk/core';

type Data<Mutation extends 'createTemplateItems' | 'createOfferLines'> =
  NonNullable<Parameters<CoreApiClient['mutation']>[0][Mutation]> extends {
    __args: { data: (infer Item)[] };
  }
    ? Item
    : never;

const euros = (amount: number) => ({ amountMicros: amount * 1_000_000, currencyCode: 'EUR' });

const task = (key: string, title: string, dueOffsetDays: number, dependsOnKey?: string) => ({
  kind: 'TASK' as const,
  key,
  title,
  dueOffsetDays,
  dependsOnKey
});

const cost = (key: string, title: string, budgetBasis: 'FIXED' | 'PER_GUEST', amount: number) => ({
  kind: 'BUDGET_LINE' as const,
  key,
  title,
  budgetDirection: 'COST' as const,
  budgetBasis,
  plannedAmount: euros(amount)
});

const weddingItems = [
  task('sopralluogo', 'Sopralluogo con gli sposi', -120),
  task('menu', 'Conferma del menu', -60, 'sopralluogo'),
  task('fiori', 'Scelta dei fiori', -45, 'sopralluogo'),
  task('musica', 'Conferma dei musicisti', -45),
  task('invitati', 'Numero definitivo degli invitati', -14, 'menu'),
  task('tavoli', 'Disposizione dei tavoli', -7, 'invitati'),
  task('prove', 'Allestimento e prove', -1, 'tavoli'),
  task('saldo', 'Verifica del saldo', 7),
  cost('catering', 'Catering', 'PER_GUEST', 45),
  cost('fioraio', 'Fiori', 'FIXED', 900)
];

const corporateItems = [
  task('programma', 'Programma della giornata', -60),
  task('relatori', 'Conferma dei relatori', -30, 'programma'),
  task('sale', 'Allestimento delle sale', -1, 'programma'),
  task('riepilogo', 'Riepilogo per il cliente', 5),
  cost('tecnica', 'Audio e video', 'FIXED', 1500),
  cost('pausa', 'Pausa caffè', 'PER_GUEST', 12)
];

export async function seedDemo(client: CoreApiClient) {
  const weddingTemplateId = await createTemplate(client, 'Matrimonio (esempio)', weddingItems);
  const corporateTemplateId = await createTemplate(
    client,
    'Evento aziendale (esempio)',
    corporateItems
  );

  return {
    weddingTemplateId,
    corporateTemplateId,
    ...(await createVenue(client)),
    ...(await createWeddingOffer(client))
  };
}

async function createTemplate(
  client: CoreApiClient,
  name: string,
  items: Data<'createTemplateItems'>[]
): Promise<string> {
  const { createEventTemplate } = await client.mutation({
    createEventTemplate: { __args: { data: { name } }, id: true }
  });
  const templateId = createEventTemplate!.id;

  await client.mutation({
    createTemplateItems: {
      __args: { data: items.map((item, sortOrder) => ({ ...item, sortOrder, templateId })) },
      id: true
    }
  });

  return templateId;
}

async function createVenue(client: CoreApiClient) {
  const { createVenue: venue } = await client.mutation({
    createVenue: { __args: { data: { name: 'Villa dei Tigli (esempio)' } }, id: true }
  });
  const venueId = venue!.id;
  const { createVenueSpaces: spaces } = await client.mutation({
    createVenueSpaces: {
      __args: {
        data: ['Salone', 'Limonaia', 'Sala delle carte'].map((name) => ({ name, venueId }))
      },
      id: true
    }
  });
  const spaceIds = spaces!.map(({ id }) => id);

  await client.mutation({
    createSpaceCapacities: {
      __args: {
        data: spaceIds.map((spaceId, index) => ({
          name: 'Banchetto',
          spaceId,
          layout: 'BANQUET',
          maxPeople: [150, 80, 40][index],
          sourceUrl: { primaryLinkUrl: 'https://example.com/villa-dei-tigli', primaryLinkLabel: '' }
        }))
      },
      id: true
    }
  });

  return { venueId, spaceIds };
}

/** 95 guests at 82.50 euros and a fixed setup: net 9,037.50, VAT 1,047.75, gross 10,085.25. */
async function createWeddingOffer(client: CoreApiClient) {
  const { createPerson } = await client.mutation({
    createPerson: {
      __args: {
        data: {
          name: { firstName: 'Giulia', lastName: 'Esempio' },
          emails: { primaryEmail: `giulia.${crypto.randomUUID()}@example.com` }
        }
      },
      id: true
    }
  });
  const { createOpportunity } = await client.mutation({
    createOpportunity: {
      __args: {
        data: {
          name: 'Matrimonio Giulia e Marco (esempio)',
          pointOfContactId: createPerson!.id,
          eventType: 'Matrimonio',
          eventDate: '2099-06-13',
          expectedGuests: 95,
          leadSource: 'EMAIL'
        }
      },
      id: true
    }
  });
  const opportunityId = createOpportunity!.id;

  return { opportunityId, offerId: await createOffer(client, opportunityId, weddingLines) };
}

const weddingLines = [
  { description: 'Banchetto', quantity: 95, unitPrice: euros(82.5), vatRate: 'VAT_10' as const },
  { description: 'Allestimento', quantity: 1, unitPrice: euros(1200), vatRate: 'VAT_22' as const }
];

export async function createOffer(
  client: CoreApiClient,
  opportunityId: string,
  lines: Data<'createOfferLines'>[]
): Promise<string> {
  const { createOffer: offer } = await client.mutation({
    createOffer: {
      __args: {
        data: {
          name: 'Offerta di esempio',
          opportunityId,
          validUntil: '2099-01-31',
          terms: 'Caparra del 30% alla conferma.'
        }
      },
      id: true
    }
  });
  const offerId = offer!.id;

  await client.mutation({
    createOfferLines: {
      __args: { data: lines.map((line, sortOrder) => ({ ...line, sortOrder, offerId })) },
      id: true
    }
  });

  return offerId;
}

if (import.meta.main) {
  const { hostname } = new URL(process.env.TWENTY_API_URL ?? 'http://missing.invalid');

  if (hostname !== 'localhost') {
    console.error(`seed-demo writes invented data only to localhost, not to ${hostname}.`);
    process.exit(1);
  }

  await seedDemo(new CoreApiClient());
  console.log('Demo data created.');
}
