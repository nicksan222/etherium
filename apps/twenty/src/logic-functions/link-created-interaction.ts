import { linkInteraction } from 'src/commands/link-interaction';
import { INTERACTION_UNIVERSAL_IDENTIFIER } from 'src/constants/interaction';
import { interactionRepository } from 'src/repositories/interaction';
import { defineLogicFunction } from 'twenty-sdk/define';

export default defineLogicFunction({
  universalIdentifier: '4e6b93d1-d62e-43d2-8cc6-eb97a2b2f4db',
  name: 'link-created-interaction',
  description: 'Riporta sulla sede o sul fornitore le interazioni di una richiesta.',
  timeoutSeconds: 30,
  eventTriggerSettings: {
    on: 'recordEvent',
    objectUniversalIdentifier: INTERACTION_UNIVERSAL_IDENTIFIER,
    action: 'created'
  },
  handler: ({ recordId }: { recordId: string }) =>
    linkInteraction(recordId, interactionRepository())
});
