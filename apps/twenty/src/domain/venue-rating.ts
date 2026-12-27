export type VenueRating = 'GOOD' | 'TO_CHECK' | 'POOR';

/** What the decision model answered, with how likely it finds its own answer. */
export type Judgement = { rating: VenueRating; probability: number };

type RatedVenue = { capacity: { people: number } | null; isSourceChecked: boolean };

/**
 * Below this a person decides. It is the example value of the vendor: compare it with venues rated
 * by hand before trusting it.
 */
const sureFrom = 0.67;

const isTooSmall = ({ capacity }: RatedVenue, people: number | null) =>
  capacity !== null && people !== null && capacity.people < people;

/** Numbers are compared here, since models are poor at it, so a venue too small is not asked about. */
export function needsJudgement(venue: RatedVenue, people: number | null): boolean {
  return !isTooSmall(venue, people);
}

export function rateVenue({
  venue,
  people,
  judgement
}: {
  venue: RatedVenue;
  people: number | null;
  /** `null` without a key for the model, or when it failed. */
  judgement: Judgement | null;
}): VenueRating {
  if (isTooSmall(venue, people)) return 'POOR';

  if (!judgement || judgement.probability < sureFrom) return 'TO_CHECK';

  const isUnclear = !venue.isSourceChecked || (people !== null && venue.capacity === null);

  return judgement.rating === 'GOOD' && isUnclear ? 'TO_CHECK' : judgement.rating;
}
