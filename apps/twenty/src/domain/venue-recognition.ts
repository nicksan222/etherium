export type FoundState = 'NEW' | 'KNOWN' | 'MAYBE_KNOWN' | 'ADDED' | 'DISCARDED';

export type KnownVenue = {
  id: string;
  name: string;
  website: string | null;
  sourceKey: string | null;
  contactStatus: string | null;
  zoneIds: string[];
};

export type Recognition =
  | { state: 'NEW'; venue: null }
  | { state: 'KNOWN' | 'MAYBE_KNOWN'; venue: KnownVenue };

/** Words without accents, capitals or punctuation, as two pages may write the same name. */
export function plainText(text: string): string {
  return text
    .normalize('NFD')
    .replaceAll(/\p{M}/gu, '')
    .toLowerCase()
    .replaceAll(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();
}

/** The same for one venue in every search, or `null` until both parts are known. */
export function venueSourceKey(name: string, municipality: string): string | null {
  const parts = [municipality, name].map((part) => plainText(part).replaceAll(' ', '-'));

  return parts.includes('') ? null : `web:${parts.join(':')}`;
}

export function websiteOf(url: string | null): string | null {
  return url && URL.canParse(url) ? new URL(url).hostname.replace(/^www\./, '') : null;
}

/**
 * Compares a venue from the web with ours. Only the key is certain: a chain shares a website, so a
 * person decides on the rest. A website of several venues is a portal and says nothing.
 */
export function recogniseVenue(
  found: { name: string; municipality: string; sourceUrl: string; zoneId: string },
  venues: KnownVenue[]
): Recognition {
  const key = venueSourceKey(found.name, found.municipality);
  const same = venues.find(({ sourceKey }) => key !== null && sourceKey === key);

  if (same) return { state: 'KNOWN', venue: same };

  const website = websiteOf(found.sourceUrl);
  const name = plainText(found.name);
  const onWebsite = venues.filter(
    (venue) => website !== null && websiteOf(venue.website) === website
  );
  const similar =
    venues.find(
      (venue) => venue.zoneIds.includes(found.zoneId) && plainText(venue.name) === name
    ) ?? (onWebsite.length === 1 ? onWebsite[0] : undefined);

  return similar ? { state: 'MAYBE_KNOWN', venue: similar } : { state: 'NEW', venue: null };
}
