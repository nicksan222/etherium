import { expect, test } from 'vite-plus/test';

import { readAll } from './all-pages';

const page = (nodes: number[], endCursor: string | null) => ({
  edges: nodes.map((node) => ({ node })),
  pageInfo: { hasNextPage: endCursor !== null, endCursor }
});

test('reads every page in order', async () => {
  const pages = new Map([
    [undefined, page([1, 2], 'a')],
    ['a', page([3], 'b')],
    ['b', page([4], null)]
  ] as [string | undefined, ReturnType<typeof page>][]);

  expect(await readAll(async (after) => pages.get(after))).toEqual([1, 2, 3, 4]);
});

test('an object without records gives an empty list', async () => {
  expect(await readAll(async () => null)).toEqual([]);
});
