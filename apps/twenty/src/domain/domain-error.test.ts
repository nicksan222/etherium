import { expect, test } from 'vite-plus/test';

import { DomainError } from './domain-error';

test('keeps the code for decisions, the message for people and the cause for debugging', () => {
  const cause = new Error('offline');
  const error = new DomainError('OFFER_EMPTY', 'Aggiungi almeno una riga.', { cause });

  expect(error).toBeInstanceOf(Error);
  expect(error).toMatchObject({
    name: 'DomainError',
    code: 'OFFER_EMPTY',
    message: 'Aggiungi almeno una riga.',
    cause
  });
});
