import {
  EVENT_PROJECT_UNIVERSAL_IDENTIFIER,
  EVENT_PROJECT_SOURCE_KEY_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/event-project';
import { defineIndex } from 'twenty-sdk/define';

/** Lets only one of two simultaneous requests create the event of an accepted offer. */
export default defineIndex({
  universalIdentifier: 'd2a84a5d-81ea-45a6-96fd-7cb309813e99',
  objectUniversalIdentifier: EVENT_PROJECT_UNIVERSAL_IDENTIFIER,
  isUnique: true,
  fields: [
    {
      universalIdentifier: 'fc0a367b-6173-422c-9501-c6246cc63ad1',
      fieldUniversalIdentifier: EVENT_PROJECT_SOURCE_KEY_FIELD_UNIVERSAL_IDENTIFIER
    }
  ]
});
