import { expect, test } from 'vite-plus/test';

import { webSearch } from './web-search';

const brief = {
  zone: { name: 'Bergamo Est', province: 'Bergamo', region: 'Lombardia' },
  request: 'Villa con giardino',
  people: 150
};

test('sends only what the search needs', async () => {
  const inputs: string[] = [];
  const search = webSearch(async (input) => {
    inputs.push(input);

    return { status: 'COMPLETED', result: { venues: '[]' }, error: null };
  });
  const stored = { ...brief, id: 'search-1', zoneId: 'zone-1' };

  expect(await search.findVenues(stored)).toBe('[]');
  expect(JSON.parse(inputs[0]!)).toEqual(brief);
});

test('an answer without a list is empty text', async () => {
  const search = webSearch(async () => ({ status: 'COMPLETED', result: null, error: null }));

  expect(await search.findVenues(brief)).toBe('');
});

test.each(['FAILED', 'RUNNING', 'SUSPENDED'] as const)(
  'refuses a run that is %s',
  async (status) => {
    const search = webSearch(async () => ({ status, result: null, error: 'provider down' }));

    await expect(search.findVenues(brief)).rejects.toMatchObject({
      code: 'WEB_SEARCH_FAILED',
      message: expect.not.stringContaining('provider down')
    });
  }
);
