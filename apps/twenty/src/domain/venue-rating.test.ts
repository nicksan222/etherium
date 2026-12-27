import { expect, test } from 'vite-plus/test';

import { needsJudgement, rateVenue } from './venue-rating';

const venue = { capacity: { people: 180 }, isSourceChecked: true };

const sure = { rating: 'GOOD', probability: 0.9 } as const;

test('follows a sure judgement', () => {
  expect(rateVenue({ venue, people: 150, judgement: sure })).toBe('GOOD');
  expect(rateVenue({ venue, people: null, judgement: { rating: 'POOR', probability: 0.8 } })).toBe(
    'POOR'
  );
});

test('a person checks what the model is not sure of', () => {
  const rate = (probability: number) =>
    rateVenue({ venue, people: null, judgement: { rating: 'GOOD', probability } });

  expect(rate(0.66)).toBe('TO_CHECK');
  expect(rate(0.67)).toBe('GOOD');
});

test('a person checks everything when there is no judgement', () => {
  expect(rateVenue({ venue, people: 150, judgement: null })).toBe('TO_CHECK');
});

test('too few places is a poor match, whatever the model says', () => {
  expect(rateVenue({ venue, people: 181, judgement: sure })).toBe('POOR');
  expect(rateVenue({ venue, people: 180, judgement: sure })).toBe('GOOD');
  expect(needsJudgement(venue, 181)).toBe(false);
  expect(needsJudgement(venue, 180)).toBe(true);
});

test('a missing capacity matters only when people were asked for', () => {
  const unknown = { ...venue, capacity: null };

  expect(rateVenue({ venue: unknown, people: 150, judgement: sure })).toBe('TO_CHECK');
  expect(rateVenue({ venue: unknown, people: null, judgement: sure })).toBe('GOOD');
});

test('a page we could not read is never a good match', () => {
  const unread = { ...venue, isSourceChecked: false };

  expect(rateVenue({ venue: unread, people: null, judgement: sure })).toBe('TO_CHECK');
  expect(
    rateVenue({ venue: unread, people: null, judgement: { rating: 'POOR', probability: 0.9 } })
  ).toBe('POOR');
});
