import { DomainError } from './domain-error';
import { italianZones } from './italian-zones';
import { readEmail, readPhone } from './venue-contacts';
import { plainText } from './venue-recognition';

/** More than a person reads at once, and every page of theirs is opened. */
export const maximumFound = 15;

const maximumRequestLength = 2000;

/** The longest Twenty lets a function run. */
const interruptedAfterMilliseconds = 15 * 60_000;

export type SearchStatus = 'RUNNING' | 'DONE' | 'FAILED';

export type SearchBrief = {
  zone: { name: string; province: string; region: string };
  request: string;
  people: number | null;
};

export type FoundVenue = {
  name: string;
  /** Empty, like every other detail the pages do not say. */
  municipality: string;
  address: string;
  description: string;
  sourceUrl: string;
  capacity: { people: number; sourceUrl: string } | null;
  /** The preset zone the search places it in, which is an estimate. */
  zoneKey: string | null;
  /** How to reach the venue. One of the two may be empty. */
  contacts: { email: string; phone: string; sourceUrl: string } | null;
};

export function checkRequest(text: string): string {
  const request = text.trim();

  if (!request) throw new DomainError('REQUEST_MISSING', 'Scrivi che cosa cerchi.');

  if (request.length > maximumRequestLength)
    throw new DomainError(
      'REQUEST_TOO_LONG',
      `La richiesta supera i ${maximumRequestLength} caratteri.`
    );

  return request;
}

export function readPeople(text: string): number | null {
  const people = text.trim();

  if (!people) return null;

  if (!/^[1-9]\d{0,5}$/.test(people))
    throw new DomainError('PEOPLE_INVALID', 'Scrivi il numero di persone in cifre, come 150.');

  return Number(people);
}

export function isInterrupted({ startedAt }: { startedAt: string | null }, now: Date): boolean {
  return (
    startedAt === null || now.getTime() - Date.parse(startedAt) >= interruptedAfterMilliseconds
  );
}

/** Reads the answer of the web search, which may hold anything, and keeps only what has a page. */
export function parseFoundVenues(answer: string): FoundVenue[] {
  const unique = new Map<string, FoundVenue>();

  for (const item of parseList(answer)) {
    const venue = toFoundVenue(item);

    if (!venue) continue;

    const key = plainText(`${venue.name} ${venue.municipality}`);

    if (!unique.has(key)) unique.set(key, venue);
  }

  return [...unique.values()].slice(0, maximumFound);
}

function parseList(answer: string): unknown[] {
  // Models like to wrap JSON in a Markdown code block.
  const json = answer.trim().replaceAll(/^```(?:json)?|```$/g, '');

  try {
    const value: unknown = JSON.parse(json);

    if (Array.isArray(value)) return value;
  } catch (error) {
    throw invalidAnswer(error);
  }

  throw invalidAnswer();
}

const invalidAnswer = (cause?: unknown) =>
  new DomainError('SEARCH_ANSWER_INVALID', 'La ricerca non ha dato un elenco leggibile. Riprova.', {
    cause
  });

function toFoundVenue(item: unknown): FoundVenue | undefined {
  const details = Object(item) as Record<string, unknown>;
  const name = readLine(details.name);
  const sourceUrl = readLine(details.sourceUrl);

  if (!name || !isPublicPage(sourceUrl)) return undefined;

  return {
    name,
    municipality: readLine(details.municipality),
    address: readLine(details.address),
    description: readLine(details.description),
    sourceUrl,
    capacity: toCapacity(details.capacity, readLine(details.capacitySourceUrl)),
    zoneKey: toZoneKey(details),
    contacts: toContacts(details)
  };
}

const readLine = (value: unknown) =>
  typeof value === 'string' ? value.replaceAll(/\s+/g, ' ').trim().slice(0, 1000) : '';

function toCapacity(people: unknown, sourceUrl: string): FoundVenue['capacity'] {
  return typeof people === 'number' &&
    Number.isInteger(people) &&
    people > 0 &&
    isPublicPage(sourceUrl)
    ? { people, sourceUrl }
    : null;
}

function toZoneKey({ province, area }: Record<string, unknown>): string | null {
  const key = `IT-${readLine(province).toUpperCase()}-${readLine(area).toUpperCase()}`;

  return italianZones.some(({ sourceKey }) => sourceKey === key) ? key : null;
}

function toContacts(details: Record<string, unknown>): FoundVenue['contacts'] {
  const email = readEmail(details.email);
  const phone = readPhone(details.phone);
  const sourceUrl = readLine(details.contactSourceUrl);

  return (email || phone) && isPublicPage(sourceUrl) ? { email, phone, sourceUrl } : null;
}

/** An address on the open web. Our server opens these, so nothing may point inside its network. */
export function isPublicPage(url: string): boolean {
  if (!URL.canParse(url)) return false;

  const { protocol, hostname, port, username } = new URL(url);

  return (
    protocol === 'https:' &&
    port === '' &&
    username === '' &&
    // A name with a dot that ends in letters is no IP address and no machine of a local network.
    /\.[a-z][a-z\d-]*$/.test(hostname) &&
    !/\.(?:local|localhost|internal|lan|home|corp|intranet)$/.test(hostname)
  );
}
