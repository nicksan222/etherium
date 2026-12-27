import { expect, test } from 'vite-plus/test';

import { parseEmail } from './email-address';

test.each([
  ['giulia@example.com', 'giulia@example.com'],
  ['  Giulia.Rossi+feste@Posta.Example.COM ', 'giulia.rossi+feste@posta.example.com']
])('reads "%s"', (text, expected) => {
  expect(parseEmail(text)).toBe(expected);
});

test.each([
  '',
  'giulia',
  'giulia@example',
  '@example.com',
  'giulia rossi@example.com',
  // Means "anything" in a search.
  '%@example.com',
  '<b>@example.com',
  `${'a'.repeat(250)}@example.com`
])('refuses "%s"', (text) => {
  expect(parseEmail(text)).toBeUndefined();
});
