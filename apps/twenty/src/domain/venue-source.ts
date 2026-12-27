import { saysEmail, saysPhone } from './venue-contacts';
import { plainText } from './venue-recognition';
import type { FoundVenue } from './venue-search';

export type WebPage =
  | { status: 'OPENED'; text: string }
  /** There is no such page, or no such site. */
  | { status: 'MISSING' }
  /** It refused us, took too long or is no web page. */
  | { status: 'UNREADABLE' };

export type CheckedVenue = FoundVenue & { isSourceChecked: boolean };

/** Shorter pages are frames that a script fills in the browser, which we do not run. */
const readableLength = 200;

/**
 * Compares what the search says with the pages it names, because a model can invent both. A venue
 * its own page does not name is dropped, and so are a capacity and contacts no page says.
 */
export function checkSources(venue: FoundVenue, pageAt: PageAt): CheckedVenue | undefined {
  const page = pageAt(venue.sourceUrl);

  if (page.status === 'MISSING') return undefined;

  const isReadable = canBeRead(page);

  if (isReadable && !namesVenue(page.text, venue.name)) return undefined;

  return {
    ...venue,
    capacity: checkCapacity(venue.capacity, pageAt),
    contacts: checkContacts(venue.contacts, pageAt),
    isSourceChecked: isReadable
  };
}

type PageAt = (url: string) => WebPage;

const textAt = (url: string, pageAt: PageAt) => {
  const page = pageAt(url);

  return page.status === 'OPENED' ? page.text : '';
};

function checkCapacity(capacity: FoundVenue['capacity'], pageAt: PageAt): FoundVenue['capacity'] {
  return capacity && saysNumber(textAt(capacity.sourceUrl, pageAt), capacity.people)
    ? capacity
    : null;
}

function checkContacts(contacts: FoundVenue['contacts'], pageAt: PageAt): FoundVenue['contacts'] {
  if (!contacts) return null;

  const text = textAt(contacts.sourceUrl, pageAt);
  const email = saysEmail(text, contacts.email) ? contacts.email : '';
  const phone = saysPhone(text, contacts.phone) ? contacts.phone : '';

  return email || phone ? { ...contacts, email, phone } : null;
}

const canBeRead = (page: WebPage): page is Extract<WebPage, { status: 'OPENED' }> =>
  page.status === 'OPENED' && page.text.length >= readableLength;

function namesVenue(text: string, name: string): boolean {
  const words = new Set(plainText(text).split(' '));

  return plainText(name)
    .split(' ')
    .every((word) => words.has(word));
}

function saysNumber(text: string, people: number): boolean {
  // Italian pages write 1200, 1.200, 1 200 or 1’200.
  const digits = text.replaceAll(/(?<=\d)[.\s'’](?=\d{3}(?!\d))/g, '');

  return new RegExp(`(?<!\\d)${people}(?!\\d)`).test(digits);
}

const entities: Record<string, string> = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  nbsp: ' ',
  agrave: 'à',
  egrave: 'è',
  eacute: 'é',
  igrave: 'ì',
  ograve: 'ò',
  ugrave: 'ù',
  rsquo: '’'
};

/** The words a person reads on a page. It is only searched for a name, never shown. */
export function readPage(html: string): string {
  return (
    html
      .replaceAll(/<!--[\s\S]*?-->|<(script|style|noscript)\b[\s\S]*?<\/\1\s*>/gi, ' ')
      .replaceAll(/<meta\b[^>]*?\bcontent="([^"]*)"[^>]*>/gi, ' $1 ')
      // Contacts are often only in the link.
      .replaceAll(/<a\b[^>]*?\bhref=["'](?:mailto|tel):([^"'?]*)[^>]*>/gi, ' $1 ')
      .replaceAll(/<[^>]*>/g, ' ')
      .replaceAll(/&(?:#(\d+)|#x([\da-f]+)|(\w+));/gi, decodeEntity)
      .replaceAll(/\s+/g, ' ')
      .trim()
  );
}

function decodeEntity(entity: string, decimal?: string, hexadecimal?: string, name?: string) {
  if (name) return entities[name.toLowerCase()] ?? entity;

  const code = decimal ? Number(decimal) : Number.parseInt(hexadecimal!, 16);

  return code <= 0x10_ff_ff ? String.fromCodePoint(code) : ' ';
}
