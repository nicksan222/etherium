import { checkCapacity } from './capacity';
import type { Capacity, Layout } from './capacity';
import { validateSession } from './session';
import type { SessionInput, SessionProblem } from './session';

export type CheckedSession = Omit<SessionInput, 'startsAt' | 'endsAt'> & {
  name: string;
  startsAt: string | null;
  endsAt: string | null;
  layout: Layout | null;
  expectedPeople: number | null;
  /** The event it belongs to, unless that is in the trash. */
  eventProject: { status: string | null } | null;
  /** Of the space the session uses. */
  capacities: Capacity[];
};

type EventProblem = SessionProblem | 'TIME_MISSING' | 'TOO_MANY_PEOPLE' | 'CAPACITY_UNKNOWN';

const messages: Record<EventProblem, string> = {
  ENDS_BEFORE_START: 'Finisce prima di iniziare.',
  SPACE_OF_ANOTHER_VENUE: 'Lo spazio appartiene a un’altra sede.',
  OVERLAPS_IN_SPACE: 'Lo spazio è già occupato da un’altra sessione in questo orario.',
  TIME_MISSING: 'Mancano l’inizio o la fine.',
  TOO_MANY_PEOPLE: 'Le persone previste superano la capienza dello spazio.',
  CAPACITY_UNKNOWN: 'Nessuna capienza con una fonte per questo spazio e questo allestimento.'
};

/**
 * What to look at in the sessions of an event. `others` holds every session that uses the same
 * spaces, those of other events included. A cancelled or deleted event keeps no space.
 */
export function checkEvent(
  sessions: CheckedSession[],
  others: CheckedSession[]
): { id: string; name: string; problems: string[] }[] {
  const timedOthers = others.filter(isTakingPlace).filter(isTimed);

  return sessions.flatMap((session) => {
    const problems = [
      ...(isTimed(session) ? validateSession(session, timedOthers) : ['TIME_MISSING' as const]),
      ...capacityProblems(session)
    ];

    return problems.length > 0
      ? [{ id: session.id, name: session.name, problems: problems.map((code) => messages[code]) }]
      : [];
  });
}

function isTakingPlace({ eventProject }: CheckedSession): boolean {
  return eventProject !== null && eventProject.status !== 'CANCELLED';
}

function isTimed(session: CheckedSession): session is CheckedSession & SessionInput {
  return session.startsAt !== null && session.endsAt !== null;
}

/** Asked only once the session says where it is, how the room is set and how many people come. */
function capacityProblems(session: CheckedSession): EventProblem[] {
  const { space, layout, expectedPeople, capacities } = session;

  if (!space || !layout || expectedPeople === null) return [];

  const answer = checkCapacity({ people: expectedPeople, layout, capacities });

  return answer === 'FITS' ? [] : [answer === 'UNKNOWN' ? 'CAPACITY_UNKNOWN' : 'TOO_MANY_PEOPLE'];
}
