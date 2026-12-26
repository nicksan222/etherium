import { expect, test } from 'vite-plus/test';

import { createOnce } from './create-once';

const taken = () => Promise.reject(new Error('duplicate'));

test('creates the record', async () => {
  expect(await createOnce(async () => 'new', taken)).toEqual({ id: 'new', created: true });
});

test('finds the record an earlier attempt created', async () => {
  expect(await createOnce(taken, async () => 'old')).toEqual({ id: 'old', created: false });
});

test('an error that is not a duplicate stays an error', async () => {
  await expect(createOnce(taken, async () => undefined)).rejects.toThrow('duplicate');
});
