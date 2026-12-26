import { expect, test } from 'vite-plus/test';

import { addDays, dueInstant, romeDate } from './calendar-date';

test.each([
  ['2027-03-29', -1, '2027-03-28'],
  ['2027-03-27', 1, '2027-03-28'],
  ['2027-10-31', 1, '2027-11-01'],
  ['2028-02-28', 1, '2028-02-29'],
  ['2027-12-31', 1, '2028-01-01'],
  ['2027-06-15', 0, '2027-06-15']
])('%s and %i days is %s', (date, days, expected) => {
  expect(addDays(date, days)).toBe(expected);
});

test.each(['2027-02-30', '2027-13-01', '2027-2-3', '2027-02-03T00:00:00Z', ''])(
  'rejects the date "%s"',
  (date) => {
    expect(() => addDays(date, 1)).toThrow('YYYY-MM-DD');
  }
);

test.each([0.5, Number.NaN, 1e9])('rejects %d days', (days) => {
  expect(() => addDays('2027-01-01', days)).toThrow('days');
});

test.each([
  ['2027-01-14T22:59:59Z', '2027-01-14'],
  ['2027-01-14T23:00:00Z', '2027-01-15'],
  ['2027-07-14T21:59:59Z', '2027-07-14'],
  ['2027-07-14T22:00:00Z', '2027-07-15']
])('at %s the date in Rome is %s', (now, expected) => {
  expect(romeDate(new Date(now))).toBe(expected);
});

test.each(['2027-01-15', '2027-03-28', '2027-07-15', '2027-10-31'])(
  'a task due on %s is due that day in Rome',
  (date) => {
    expect(romeDate(new Date(dueInstant(date)))).toBe(date);
  }
);
