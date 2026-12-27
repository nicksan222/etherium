import { VENUE_FINDER_ROLE_UNIVERSAL_IDENTIFIER } from 'src/constants/venue-search';
import { defineRole } from 'twenty-sdk/define';

/** Reads and writes nothing: a web page could tell the agent to, and it must not be able to. */
export default defineRole({
  universalIdentifier: VENUE_FINDER_ROLE_UNIVERSAL_IDENTIFIER,
  label: 'Cerca sedi sul web',
  description: 'Per l’agente che cerca sedi: nessun accesso ai dati',
  recordsPermissions: {
    canReadAllRecords: false,
    canUpdateAllRecords: false,
    canSoftDeleteAllRecords: false,
    canDestroyAllRecords: false
  },
  canBeAssignedToUsers: false,
  canBeAssignedToAgents: true,
  canBeAssignedToApiKeys: false
});
