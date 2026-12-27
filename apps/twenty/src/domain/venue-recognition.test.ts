import { expect, test } from 'vite-plus/test';

import { recogniseVenue, venueSourceKey, websiteOf } from './venue-recognition';
import type { KnownVenue } from './venue-recognition';

const known: KnownVenue = {
  id: 'venue-1',
  name: 'Villa Esempio',
  website: null,
  sourceKey: null,
  contactStatus: 'TO_CONTACT',
  isInZone: false
};

const found = {
  name: 'Villa Esempio',
  municipality: 'Bergamo',
  sourceUrl: 'https://www.villa-esempio.test/sale'
};

test('the same venue gets the same key, however it is written', () => {
  expect(venueSourceKey('Villa  Esempio', 'Cantù')).toBe('web:cantu:villa-esempio');
  expect(venueSourceKey('VILLA “ESEMPIO”', 'cantu')).toBe('web:cantu:villa-esempio');
});

test('there is no key without a name and a municipality', () => {
  expect(venueSourceKey('Villa Esempio', ' ')).toBeNull();
  expect(venueSourceKey('—', 'Bergamo')).toBeNull();
});

test('a website is its host, and text that is no address has none', () => {
  expect(websiteOf('https://www.Villa-Esempio.test/sale?x=1')).toBe('villa-esempio.test');
  expect(websiteOf('villa esempio')).toBeNull();
  expect(websiteOf(null)).toBeNull();
});

test('the same key is the same venue', () => {
  const venue = { ...known, name: 'Altro nome', sourceKey: 'web:bergamo:villa-esempio' };

  expect(recogniseVenue(found, [known, venue])).toEqual({ state: 'KNOWN', venue });
});

test('the same website may be the same venue', () => {
  const venue = { ...known, name: 'Altro nome', website: 'https://villa-esempio.test' };

  expect(recogniseVenue(found, [venue])).toEqual({ state: 'MAYBE_KNOWN', venue });
});

test('the same name may be the same venue only in the same zone', () => {
  const venue = { ...known, name: 'villa esempio', isInZone: true };

  expect(recogniseVenue(found, [venue])).toEqual({ state: 'MAYBE_KNOWN', venue });
  expect(recogniseVenue(found, [known])).toEqual({ state: 'NEW', venue: null });
});

test('missing keys and websites never match each other', () => {
  const unclear = { name: 'Cascina Prova', municipality: '', sourceUrl: 'nessuna' };

  expect(recogniseVenue(unclear, [known])).toEqual({ state: 'NEW', venue: null });
});
