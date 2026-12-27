import { expect, test } from 'vite-plus/test';

import {
  checkRequest,
  isInterrupted,
  maximumFound,
  parseFoundVenues,
  readPeople
} from './venue-search';

const villa = {
  name: 'Villa Esempio',
  municipality: 'Bergamo',
  address: 'Via Prova 1',
  description: 'Villa con giardino.',
  sourceUrl: 'https://villa.test/',
  capacity: 180,
  capacitySourceUrl: 'https://villa.test/sale'
};

const parse = (...venues: unknown[]) => parseFoundVenues(JSON.stringify(venues));

test('reads what the search found', () => {
  expect(parse(villa)).toEqual([
    {
      name: 'Villa Esempio',
      municipality: 'Bergamo',
      address: 'Via Prova 1',
      description: 'Villa con giardino.',
      sourceUrl: 'https://villa.test/',
      capacity: { people: 180, sourceUrl: 'https://villa.test/sale' },
      zoneKey: null,
      contacts: null
    }
  ]);
  expect(parse()).toEqual([]);
});

test('reads a list inside a code block', () => {
  expect(parseFoundVenues(`\`\`\`json\n${JSON.stringify([villa])}\n\`\`\``)).toHaveLength(1);
});

test('drops a venue without a name or a public page', () => {
  expect(parse({ ...villa, name: ' ' })).toEqual([]);
  expect(parse({ ...villa, name: 7 })).toEqual([]);
  expect(parse({ ...villa, sourceUrl: undefined })).toEqual([]);
  expect(parse('Villa Esempio', null)).toEqual([]);
});

test.each([
  'http://villa.test/',
  'https://10.0.0.1/',
  'https://[::1]/',
  'https://localhost/',
  'https://server.internal/',
  'https://printer.local/',
  'https://villa.test:8443/',
  'https://user:secret@villa.test/',
  'javascript:alert(1)'
])('never opens %s', (sourceUrl) => {
  expect(parse({ ...villa, sourceUrl })).toEqual([]);
});

test('leaves out a capacity without its page, or that is no number of people', () => {
  const capacityOf = (changes: object) => parse({ ...villa, ...changes })[0]?.capacity;

  expect(capacityOf({ capacitySourceUrl: '' })).toBeNull();
  expect(capacityOf({ capacity: null })).toBeNull();
  expect(capacityOf({ capacity: 0 })).toBeNull();
  expect(capacityOf({ capacity: 12.5 })).toBeNull();
  expect(capacityOf({ capacity: '180' })).toBeNull();
});

test('estimates one of our zones, or none', () => {
  const zoneOf = (changes: object) => parse({ ...villa, ...changes })[0]?.zoneKey;

  expect(zoneOf({ province: 'bg', area: 'E' })).toBe('IT-BG-E');
  expect(zoneOf({ province: 'BG', area: 'centro' })).toBeNull();
  expect(zoneOf({ province: 'XX', area: 'E' })).toBeNull();
  expect(zoneOf({})).toBeNull();
});

test('keeps contacts with the page they come from', () => {
  const contactsOf = (changes: object) => parse({ ...villa, ...changes })[0]?.contacts;
  const page = 'https://villa.test/contatti';

  expect(contactsOf({ email: 'Info@villa.test', phone: '', contactSourceUrl: page })).toEqual({
    email: 'info@villa.test',
    phone: '',
    sourceUrl: page
  });
  expect(contactsOf({ phone: '+39 035 123456', contactSourceUrl: page })).toEqual({
    email: '',
    phone: '035123456',
    sourceUrl: page
  });
  expect(contactsOf({ email: 'info@villa.test' })).toBeNull();
  expect(contactsOf({ contactSourceUrl: page })).toBeNull();
});

test('shows missing details as missing', () => {
  expect(parse({ name: 'Villa', sourceUrl: villa.sourceUrl })).toEqual([
    {
      name: 'Villa',
      municipality: '',
      address: '',
      description: '',
      sourceUrl: villa.sourceUrl,
      capacity: null,
      zoneKey: null,
      contacts: null
    }
  ]);
});

test('keeps one of each venue, and no more than a search may find', () => {
  const many = Array.from({ length: 20 }, (_, index) => ({ ...villa, name: `Villa ${index}` }));

  expect(parse(villa, { ...villa, name: 'villa esempio' })).toHaveLength(1);
  expect(parse(...many)).toHaveLength(maximumFound);
});

test.each(['Non ho trovato nulla.', '{"name":"Villa"}', ''])('refuses the answer %j', (answer) => {
  expect(() => parseFoundVenues(answer)).toThrow(
    expect.objectContaining({ code: 'SEARCH_ANSWER_INVALID' })
  );
});

test('a search says what to look for', () => {
  expect(checkRequest('  Villa con giardino ')).toBe('Villa con giardino');
  expect(() => checkRequest('  ')).toThrow(expect.objectContaining({ code: 'REQUEST_MISSING' }));
  expect(() => checkRequest('a'.repeat(2001))).toThrow(
    expect.objectContaining({ code: 'REQUEST_TOO_LONG' })
  );
});

test('the number of people may be missing, and otherwise is whole and positive', () => {
  expect(readPeople('')).toBeNull();
  expect(readPeople(' 150 ')).toBe(150);

  for (const text of ['0', '-3', '12,5', 'cento'])
    expect(() => readPeople(text)).toThrow(expect.objectContaining({ code: 'PEOPLE_INVALID' }));
});

test('a search that runs for longer than a function can was interrupted', () => {
  const now = new Date('2026-12-28T10:00:00Z');

  expect(isInterrupted({ startedAt: '2026-12-28T09:46:00Z' }, now)).toBe(false);
  expect(isInterrupted({ startedAt: '2026-12-28T09:45:00Z' }, now)).toBe(true);
  expect(isInterrupted({ startedAt: null }, now)).toBe(true);
});
