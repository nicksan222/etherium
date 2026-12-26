import { EVENT_CHECKS_COMPONENT_UNIVERSAL_IDENTIFIER } from 'src/constants/event-checks';
import { checkEvent } from 'src/domain/event-check';
import type { CheckedSession } from 'src/domain/event-check';
import { defineFrontComponent } from 'twenty-sdk/define';

import { Panel } from './shared/panel';
import { equals, isOneOf, readRecords } from './shared/records';
import { color, listStyle, rowStyle } from './shared/theme';

type Capacity = Omit<CheckedSession['capacities'][number], 'sourceUrl'> & {
  spaceId: string;
  sourceUrl: { primaryLinkUrl: string | null } | null;
};

type Session = Omit<CheckedSession, 'capacities'>;

/** Reads the sessions, then whatever else uses the same spaces, in other events too. */
async function load(eventProjectId: string) {
  const sessions = await readRecords<Session>('eventSessions', {
    filter: equals('eventProjectId', eventProjectId),
    withRelations: true
  });
  const spaceIds = [...new Set(sessions.flatMap(({ space }) => space?.id ?? []))];

  const [others, capacities] = spaceIds.length
    ? await Promise.all([
        readRecords<Session>('eventSessions', {
          filter: isOneOf('spaceId', spaceIds),
          withRelations: true
        }),
        readRecords<Capacity>('spaceCapacities', { filter: isOneOf('spaceId', spaceIds) })
      ])
    : [[], []];

  const withCapacities = (session: Session): CheckedSession => ({
    ...session,
    capacities: capacities
      .filter(({ spaceId }) => spaceId === session.space?.id)
      .map((capacity) => ({ ...capacity, sourceUrl: capacity.sourceUrl?.primaryLinkUrl ?? null }))
  });

  return {
    sessions: sessions.length,
    found: checkEvent(sessions.map(withCapacities), others.map(withCapacities))
  };
}

const EventChecks = () => (
  <Panel load={load}>
    {({ sessions, found }) =>
      found.length === 0 ? (
        <p>{sessions === 0 ? 'L’evento non ha ancora sessioni.' : 'Nessun problema trovato.'}</p>
      ) : (
        <ul style={listStyle}>
          {found.map(({ id, name, problems }) => (
            <li key={id} style={rowStyle}>
              <strong>{name}</strong>
              <span style={{ color: color.danger }}>{problems.join(' ')}</span>
            </li>
          ))}
        </ul>
      )
    }
  </Panel>
);

export default defineFrontComponent({
  universalIdentifier: EVENT_CHECKS_COMPONENT_UNIVERSAL_IDENTIFIER,
  name: 'event-checks',
  component: EventChecks
});
