import { expect, test } from 'vite-plus/test';

import { checkCapacity } from './capacity';
import type { Capacity } from './capacity';

const banquetFor100: Capacity = {
  layout: 'BANQUET',
  maxPeople: 100,
  sourceUrl: 'https://venue.example/rooms',
  verifiedAt: '2027-01-15'
};

test.each([
  [80, 'FITS'],
  [100, 'FITS'],
  [101, 'TOO_MANY']
])('%i people at a banquet for 100: %s', (people, expected) => {
  expect(checkCapacity({ people, layout: 'BANQUET', capacities: [banquetFor100] })).toBe(expected);
});

test.each<[string, Capacity[]]>([
  ['there are no capacities', []],
  ['only another layout has one', [{ ...banquetFor100, layout: 'THEATRE' }]],
  ['it has no source', [{ ...banquetFor100, sourceUrl: null }]],
  ['its source is blank', [{ ...banquetFor100, sourceUrl: ' ' }]]
])('is unknown when %s', (_, capacities) => {
  expect(checkCapacity({ people: 80, layout: 'BANQUET', capacities })).toBe('UNKNOWN');
});

test('uses the capacity of the requested layout', () => {
  const capacities: Capacity[] = [{ ...banquetFor100, layout: 'THEATRE', maxPeople: 200 }];

  expect(
    checkCapacity({ people: 150, layout: 'BANQUET', capacities: [...capacities, banquetFor100] })
  ).toBe('TOO_MANY');
});
