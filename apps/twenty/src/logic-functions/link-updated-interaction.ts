import { linkInteraction } from 'src/commands/link-interaction';
import {
  INTERACTION_EVENT_REQUEST_FIELD_UNIVERSAL_IDENTIFIER,
  INTERACTION_UNIVERSAL_IDENTIFIER
} from 'src/constants/interaction';
import { interactionRepository } from 'src/repositories/interaction';
import { defineLogicFunction } from 'twenty-sdk/define';

export default defineLogicFunction({
  universalIdentifier: '211754a3-e2ac-4904-a2b7-450ee64c0212',
  name: 'link-updated-interaction',
  description: 'Riporta sulla sede o sul fornitore le interazioni di una richiesta.',
  timeoutSeconds: 30,
  eventTriggerSettings: {
    on: 'recordEvent',
    objectUniversalIdentifier: INTERACTION_UNIVERSAL_IDENTIFIER,
    watchedFieldUniversalIdentifiers: [INTERACTION_EVENT_REQUEST_FIELD_UNIVERSAL_IDENTIFIER],
    action: 'updated'
  },
  handler: ({ recordId }: { recordId: string }) =>
    linkInteraction(recordId, interactionRepository())
});
