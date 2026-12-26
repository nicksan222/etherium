import { expect, test } from 'vite-plus/test';

import { sortSchema } from './sorted-schema';

const sorted = `enum Status {
  DONE

  """Not finished"""
  STARTED
}

"""An email of
two lines"""
type Email {
  address(first: Int): String

  """Unique"""
  id: ID!
}

union Target = Email | Person
`;

const shuffled = `union Target = Email | Person

"""An email of
two lines"""
type Email {
  """Unique"""
  id: ID!
  address(first: Int): String
}

enum Status {
  """Not finished"""
  STARTED
  DONE
}
`;

test('gives the same text whatever the order of types, fields and values', () => {
  expect(sortSchema(shuffled)).toBe(sorted);
  expect(sortSchema(sorted)).toBe(sorted);
});

test('still shows a field that changed', () => {
  expect(sortSchema(sorted.replace('id: ID!', 'id: ID'))).not.toBe(sorted);
});
