import { isPublicPage } from '../domain/venue-search';
import { readPage } from '../domain/venue-source';
import type { WebPage } from '../domain/venue-source';

export type WebPageRepository = { open(url: string): Promise<WebPage> };

const timeoutMilliseconds = 15_000;

const maximumBytes = 3_000_000;

const maximumRedirects = 5;

const unreadable: WebPage = { status: 'UNREADABLE' };

/** Opens pages a model named, so every address, redirects included, must be on the open web. */
export function webPageRepository(request: typeof fetch = fetch): WebPageRepository {
  return {
    async open(url) {
      const signal = AbortSignal.timeout(timeoutMilliseconds);

      try {
        const response = await follow(url, (address) =>
          request(address, { redirect: 'manual', signal, headers: { accept: 'text/html' } })
        );

        return response ? await toPage(response) : unreadable;
      } catch (error) {
        return isUnknownHost(error) ? { status: 'MISSING' } : unreadable;
      }
    }
  };
}

async function follow(
  url: string,
  request: (url: string) => Promise<Response>
): Promise<Response | undefined> {
  let address = url;

  for (let step = 0; step <= maximumRedirects && isPublicPage(address); step += 1) {
    const response = await request(address);
    const location = response.headers.get('location');

    if (response.status < 300 || response.status >= 400 || !location) return response;

    await response.body?.cancel();
    address = new URL(location, address).href;
  }

  return undefined;
}

async function toPage(response: Response): Promise<WebPage> {
  const isPage = response.ok && response.headers.get('content-type')?.includes('text/html');

  if (isPage) return { status: 'OPENED', text: readPage(await readStart(response)) };

  await response.body?.cancel();

  return response.status === 404 || response.status === 410 ? { status: 'MISSING' } : unreadable;
}

/** Stops at the maximum, however long the page says it is. */
async function readStart({ body }: Response): Promise<string> {
  if (!body) return '';

  const reader = body.getReader();
  const decoder = new TextDecoder();
  let html = '';

  for (let bytes = 0; bytes < maximumBytes;) {
    const { done, value } = await reader.read();

    if (done) return html;

    bytes += value.length;
    html += decoder.decode(value, { stream: true });
  }

  await reader.cancel();

  return html;
}

function isUnknownHost(error: unknown): boolean {
  const { cause } = Object(error) as { cause?: unknown };

  return (Object(cause) as { code?: unknown }).code === 'ENOTFOUND';
}
