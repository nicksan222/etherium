import { describe, expect, test } from 'vite-plus/test';

import { missingLeadFields, sameEmail } from './lead';
import type { Lead } from './lead';

const lead: Lead = {
  eventType: 'WEDDING',
  eventDate: '2027-06-12',
  expectedGuests: 95,
  clientBudget: { amountMicros: '9000000000', currencyCode: 'EUR' }
};

describe('missingLeadFields', () => {
  test('a complete lead misses nothing', () => {
    expect(missingLeadFields(lead)).toEqual([]);
  });

  test('names exactly the date and the guests when those are missing', () => {
    expect(missingLeadFields({ ...lead, expectedGuests: null, eventDate: null })).toEqual([
      'eventDate',
      'expectedGuests'
    ]);
  });

  test('zero guests and a zero budget are answers', () => {
    const clientBudget = { amountMicros: '0', currencyCode: 'EUR' } as const;

    expect(missingLeadFields({ ...lead, expectedGuests: 0, clientBudget })).toEqual([]);
  });

  test('empty text and an empty budget are missing', () => {
    expect(
      missingLeadFields({ ...lead, eventType: '', eventDate: '', clientBudget: null })
    ).toEqual(['eventType', 'eventDate', 'clientBudget']);
  });
});

test.each([
  ['Anna.Rossi@Example.com', ' anna.rossi@example.COM ', true],
  [' anna@example.com ', 'anna@example.com', true],
  ['anna@example.com', 'anna@example.org', false],
  ['anna@example.com', 'an na@example.com', false]
])('sameEmail("%s", "%s") is %s', (a, b, expected) => {
  expect(sameEmail(a, b)).toBe(expected);
});
