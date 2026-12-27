import { expect, test } from 'vite-plus/test';

import { inMemoryActionLog } from '../__tests__/fakes/in-memory-action-log';
import { DomainError } from '../domain/domain-error';
import type { Judgement } from '../domain/venue-rating';
import type { WebPage } from '../domain/venue-source';
import type { RatedVenue, StoredVenue } from '../repositories/found-venue';
import type { VenueSearch } from '../repositories/venue-search';
import { runVenueSearch } from './run-venue-search';

const search: VenueSearch = {
  id: 'search-1',
  zoneId: 'zone-1',
  zone: { name: 'Bergamo Est', province: 'Bergamo', region: 'Lombardia' },
  request: 'Villa con giardino',
  people: 150,
  status: 'RUNNING',
  startedAt: '2026-12-28T10:00:00.000Z'
};

const villa = {
  name: 'Villa Esempio',
  municipality: 'Bergamo',
  address: 'Via Prova 1',
  description: 'Villa con giardino.',
  sourceUrl: 'https://villa.test/',
  capacity: 180,
  capacitySourceUrl: 'https://villa.test/',
  province: 'BG',
  area: 'E',
  email: 'info@villa.test',
  phone: '',
  contactSourceUrl: 'https://villa.test/contatti'
};

const barn = {
  name: 'Cascina Prova',
  municipality: 'Treviglio',
  address: '',
  description: 'Cascina.',
  sourceUrl: 'https://cascina.test/',
  capacity: 80,
  capacitySourceUrl: 'https://cascina.test/'
};

const padding = 'Un luogo per ricevimenti immerso nel verde. '.repeat(6);

const pages: Record<string, WebPage> = {
  [villa.sourceUrl]: { status: 'OPENED', text: `Villa Esempio, 180 ospiti. ${padding}` },
  [villa.contactSourceUrl]: { status: 'OPENED', text: 'info@villa.test' },
  'https://chiusa.test/': { status: 'UNREADABLE' },
  [barn.sourceUrl]: { status: 'OPENED', text: `Cascina Prova, 80 ospiti. ${padding}` }
};

/** What the server would give back for a venue just saved. */
const toStored = ({ recognition, contacts, ...venue }: RatedVenue): StoredVenue[] =>
  recognition.state === 'NEW'
    ? [
        {
          ...venue,
          id: `found-${venue.name}`,
          state: 'NEW',
          email: contacts?.email ?? '',
          phone: contacts?.phone ?? ''
        }
      ]
    : [];

type Options = {
  stored?: VenueSearch | null;
  listed?: StoredVenue[];
  findVenues?: () => Promise<string>;
  judgement?: Judgement | null;
};

function workspace({
  stored = search,
  listed = [],
  findVenues = async () => JSON.stringify([villa, barn]),
  judgement = { rating: 'GOOD', probability: 0.9 }
}: Options = {}) {
  const outcomes: unknown[] = [];
  const saved: RatedVenue[] = [];
  const added: string[] = [];
  const opened: string[] = [];
  const asked: unknown[] = [];

  return {
    outcomes,
    saved,
    added,
    opened,
    asked,
    actionLog: inMemoryActionLog(),
    searches: {
      find: async () => stored ?? undefined,
      findRunning: async () => [],
      create: async () => '',
      restart: async () => undefined,
      async finish(_: string, outcome: object) {
        outcomes.push(outcome);
      }
    },
    foundVenues: {
      find: async () => undefined,
      existFor: async () => listed.length > 0,
      findNew: async () => [...listed, ...saved.flatMap(toStored)],
      async createAll(_: string, venues: RatedVenue[]) {
        saved.push(...venues);
      },
      setState: async () => undefined
    },
    zones: { findByKeys: async () => new Map([['IT-BG-E', 'zone-2']]) },
    venues: {
      async create({ name }: { name: string }) {
        added.push(name);

        return { id: `venue-${name}`, created: true };
      },
      coverZone: async () => undefined,
      recordCapacity: async () => undefined,
      findKnown: async () => [
        {
          id: 'venue-1',
          name: 'Cascina Prova',
          website: null,
          sourceKey: null,
          contactStatus: 'DO_NOT_CONTACT',
          zoneIds: ['zone-1']
        }
      ]
    },
    web: { findVenues },
    pages: {
      async open(url: string) {
        opened.push(url);

        return pages[url] ?? { status: 'MISSING' as const };
      }
    },
    judge: {
      async judge(subject: object) {
        asked.push(subject);

        return judgement;
      }
    }
  };
}

test('lists what the pages confirm, and adds only the new ones to ours', async () => {
  const twenty = workspace();

  await runVenueSearch('search-1', twenty);

  expect(twenty.saved).toMatchObject([
    {
      name: 'Villa Esempio',
      rating: 'GOOD',
      zoneId: 'zone-2',
      contacts: { email: 'info@villa.test' },
      recognition: { state: 'NEW' }
    },
    {
      name: 'Cascina Prova',
      rating: 'POOR',
      zoneId: 'zone-1',
      recognition: { state: 'MAYBE_KNOWN', venue: { contactStatus: 'DO_NOT_CONTACT' } }
    }
  ]);
  expect(twenty.added).toEqual(['Villa Esempio']);
  expect(twenty.outcomes).toEqual([{ status: 'DONE', note: 'Sedi aggiunte alle nostre: 1.' }]);
  // Each page once, and no question about a venue that is too small.
  expect(twenty.opened).toEqual([villa.sourceUrl, villa.contactSourceUrl, barn.sourceUrl]);
  expect(twenty.asked).toEqual([
    { request: 'Villa con giardino', description: 'Villa con giardino.' }
  ]);
});

test('says when nothing rated the venues', async () => {
  const twenty = workspace({ judgement: null });

  await runVenueSearch('search-1', twenty);

  expect(twenty.saved[0]).toMatchObject({ rating: 'TO_CHECK' });
  expect(twenty.outcomes).toEqual([
    { status: 'DONE', note: expect.stringContaining('valutazione automatica') }
  ]);
});

test('finding nothing is a result', async () => {
  const invented = { ...villa, sourceUrl: 'https://inventata.test/' };
  const nothing = workspace({ findVenues: async () => '[]' });
  const onlyInvented = workspace({ findVenues: async () => JSON.stringify([invented]) });

  await runVenueSearch('search-1', nothing);
  await runVenueSearch('search-1', onlyInvented);

  for (const { saved, outcomes } of [nothing, onlyInvented]) {
    expect(saved).toEqual([]);
    expect(outcomes).toEqual([{ status: 'DONE', note: 'Sedi aggiunte alle nostre: 0.' }]);
  }
});

test('a search delivered twice runs once', async () => {
  const twenty = workspace();

  await runVenueSearch('search-1', twenty);
  await runVenueSearch('search-1', twenty);

  expect(twenty.saved).toHaveLength(2);
  expect(twenty.outcomes).toHaveLength(1);
});

test('leaves to a person what no page confirms, or has no municipality', async () => {
  const refused = { ...villa, name: 'Villa Chiusa', sourceUrl: 'https://chiusa.test/' };
  const nowhere = { ...villa, municipality: '' };
  const twenty = workspace({ findVenues: async () => JSON.stringify([refused, nowhere]) });

  await runVenueSearch('search-1', twenty);

  expect(twenty.saved).toHaveLength(2);
  expect(twenty.added).toEqual([]);
  expect(twenty.outcomes).toEqual([
    {
      status: 'DONE',
      note: 'Sedi aggiunte alle nostre: 0. Nuove, da controllare a mano: 2.'
    }
  ]);
});

test('completes a list that was only partly added, without searching again', async () => {
  const left: StoredVenue = {
    id: 'found-1',
    name: 'Villa Rimasta',
    municipality: 'Bergamo',
    address: '',
    description: '',
    sourceUrl: villa.sourceUrl,
    capacity: null,
    email: '',
    phone: '',
    isSourceChecked: true,
    state: 'NEW',
    zoneId: 'zone-1'
  };
  const twenty = workspace({ listed: [left] });

  await runVenueSearch('search-1', twenty);

  expect(twenty.opened).toEqual([]);
  expect(twenty.added).toEqual(['Villa Rimasta']);
});

test('leaves alone a search that is over or gone', async () => {
  for (const stored of [{ ...search, status: 'DONE' as const }, null]) {
    const twenty = workspace({ stored });

    await runVenueSearch('search-1', twenty);

    expect(twenty.outcomes).toEqual([]);
  }
});

test('a refusal tells the person what to do', async () => {
  const twenty = workspace({
    findVenues: () => Promise.reject(new DomainError('WEB_SEARCH_FAILED', 'Riprova.'))
  });

  await runVenueSearch('search-1', twenty);

  expect(twenty.saved).toEqual([]);
  expect(twenty.outcomes).toEqual([{ status: 'FAILED', note: 'Riprova.' }]);
});

test('an unforeseen error keeps its text out of the record', async () => {
  const twenty = workspace({ findVenues: () => Promise.reject(new Error('token abc')) });

  await expect(runVenueSearch('search-1', twenty)).rejects.toThrow('token abc');
  expect(twenty.outcomes).toEqual([
    { status: 'FAILED', note: 'Qualcosa non ha funzionato. Ripeti la ricerca.' }
  ]);
});
