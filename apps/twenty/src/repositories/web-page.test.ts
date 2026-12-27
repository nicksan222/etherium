import { expect, test } from 'vite-plus/test';

import { webPageRepository } from './web-page';

const html = { 'content-type': 'text/html; charset=utf-8' };

/** Opens the first address of a small web, and says which addresses were asked for. */
async function open(web: Record<string, () => Response>, url = 'https://villa.test/') {
  const asked: string[] = [];
  const page = await webPageRepository(async (input) => {
    const address = String(input);

    asked.push(address);

    const answer = web[address];

    if (!answer) throw new TypeError('fetch failed', { cause: { code: 'ENOTFOUND' } });

    return answer();
  }).open(url);

  return { page, asked };
}

const redirect = (location: string) => () =>
  new Response(null, { status: 301, headers: { location } });

test('reads the words of a page', async () => {
  const { page } = await open({
    'https://villa.test/': () => new Response('<h1>Villa Esempio</h1>', { headers: html })
  });

  expect(page).toEqual({ status: 'OPENED', text: 'Villa Esempio' });
});

test('follows a redirect to another public page', async () => {
  const { page } = await open({
    'https://villa.test/': redirect('/it'),
    'https://villa.test/it': () => new Response('Benvenuti', { headers: html })
  });

  expect(page).toEqual({ status: 'OPENED', text: 'Benvenuti' });
});

test.each(['http://169.254.169.254/latest', 'https://localhost/', 'https://db.internal/'])(
  'never follows a redirect to %s',
  async (location) => {
    const { page, asked } = await open({ 'https://villa.test/': redirect(location) });

    expect(page).toEqual({ status: 'UNREADABLE' });
    expect(asked).toEqual(['https://villa.test/']);
  }
);

test('gives up on a page that redirects forever', async () => {
  const { page, asked } = await open({ 'https://villa.test/': redirect('https://villa.test/') });

  expect(page).toEqual({ status: 'UNREADABLE' });
  expect(asked).toHaveLength(6);
});

test('a page or a site that is not there is missing', async () => {
  expect((await open({})).page).toEqual({ status: 'MISSING' });

  for (const status of [404, 410])
    expect(
      (await open({ 'https://villa.test/': () => new Response('', { status }) })).page
    ).toEqual({ status: 'MISSING' });
});

test('anything else cannot be read', async () => {
  const answers = [
    () => new Response('', { status: 403 }),
    () => new Response('%PDF', { headers: { 'content-type': 'application/pdf' } }),
    () => {
      throw new DOMException('Too slow', 'TimeoutError');
    }
  ];

  for (const answer of answers)
    expect((await open({ 'https://villa.test/': answer })).page).toEqual({ status: 'UNREADABLE' });
});

test('stops reading a page that never ends', async () => {
  let chunks = 0;
  const endless = new ReadableStream<Uint8Array>({
    pull(controller) {
      chunks += 1;
      controller.enqueue(new Uint8Array(1_000_000).fill(97));
    }
  });
  const { page } = await open({
    'https://villa.test/': () => new Response(endless, { headers: html })
  });

  expect(page.status).toBe('OPENED');
  expect(chunks).toBeLessThan(6);
});

test('a page without content has no words', async () => {
  const { page } = await open({
    'https://villa.test/': () => new Response(null, { headers: html })
  });

  expect(page).toEqual({ status: 'OPENED', text: '' });
});
