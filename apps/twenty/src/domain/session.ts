export type SessionInput = {
  id: string;
  /** An ISO instant, with `Z` or an offset. */
  startsAt: string;
  endsAt: string;
  venueId: string | null;
  space: { id: string; venueId: string } | null;
};

export type SessionProblem = 'ENDS_BEFORE_START' | 'SPACE_OF_ANOTHER_VENUE' | 'OVERLAPS_IN_SPACE';

/** Lists the problems instead of refusing, because Twenty cannot block a manual save. */
export function validateSession(session: SessionInput, others: SessionInput[]): SessionProblem[] {
  const problems: SessionProblem[] = [];

  if (instant(session.endsAt) <= instant(session.startsAt)) problems.push('ENDS_BEFORE_START');

  if (isInAnotherVenue(session)) problems.push('SPACE_OF_ANOTHER_VENUE');

  if (others.some((other) => sharesSpace(session, other) && overlaps(session, other)))
    problems.push('OVERLAPS_IN_SPACE');

  return problems;
}

/** A session whose venue is still empty contradicts nothing. */
function isInAnotherVenue({ venueId, space }: SessionInput): boolean {
  return venueId !== null && space !== null && space.venueId !== venueId;
}

function sharesSpace(session: SessionInput, other: SessionInput): boolean {
  return other.id !== session.id && session.space !== null && other.space?.id === session.space.id;
}

/** The end is excluded. A session that ends before it starts takes no time, so it never overlaps. */
function overlaps(a: SessionInput, b: SessionInput): boolean {
  const start = Math.max(instant(a.startsAt), instant(b.startsAt));
  const end = Math.min(instant(a.endsAt), instant(b.endsAt));

  return start < end;
}

/** Without an offset the result would depend on the time zone of the server. */
function instant(value: string): number {
  const time = /T.*(?:Z|[+-]\d{2}:\d{2})$/.test(value) ? Date.parse(value) : Number.NaN;

  if (Number.isNaN(time)) throw new Error(`"${value}" is not an ISO instant with an offset.`);

  return time;
}
