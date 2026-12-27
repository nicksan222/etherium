import { expect, test } from 'vite-plus/test';

import { readEmail, readPhone, saysEmail, saysPhone } from './venue-contacts';

test('reads one address, and nothing that is not one', () => {
  expect(readEmail(' Info@Villa.test ')).toBe('info@villa.test');

  for (const value of ['info at villa.test', 'info@villa', 'a@b.test, c@d.test', null])
    expect(readEmail(value)).toBe('');
});

test.each(['035 123456', '+39 035/123456', '0039 (035) 12.34.56', '035-123456'])(
  'reads the Italian number %j',
  (value) => {
    expect(readPhone(value)).toBe('035123456');
  }
);

test('reads a mobile number, and nothing that is not Italian', () => {
  expect(readPhone('+39 333 1234567')).toBe('3331234567');
  // A mobile number may start with the digits of the country code.
  expect(readPhone('391 1234567')).toBe('3911234567');

  for (const value of ['+44 20 7946 0958', '12345', '800 123 456', 'da definire', 35123456])
    expect(readPhone(value)).toBe('');
});

test('finds an address only as a whole', () => {
  expect(saysEmail('Scrivi a INFO@villa.test.', 'info@villa.test')).toBe(true);
  expect(saysEmail('Scrivi a altre-info@villa.test', 'info@villa.test')).toBe(false);
});

test('finds a number however it is written', () => {
  expect(saysPhone('Tel. +39 (035) 12.34-56 Fax 035 999999', '035123456')).toBe(true);
  expect(saysPhone('Tel. 035 654321', '035123456')).toBe(false);
});
