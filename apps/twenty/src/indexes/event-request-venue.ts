import {
  EVENT_REQUEST_EVENT_PROJECT_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_VENUE_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/event-request';
import { defineIndex } from 'twenty-sdk/define';

/** An event asks a venue once, so nobody writes to it twice for the same thing. */
export default defineIndex({
  universalIdentifier: 'fc4a1e92-9428-449e-87e3-994e69b86ce7',
  objectUniversalIdentifier: EVENT_REQUEST_UNIVERSAL_IDENTIFIER,
  isUnique: true,
  fields: [
    {
      universalIdentifier: 'ac0963b8-6da2-476a-910c-54422e94bb05',
      fieldUniversalIdentifier: EVENT_REQUEST_EVENT_PROJECT_FIELD_UNIVERSAL_IDENTIFIER
    },
    {
      universalIdentifier: 'f25f9173-6b20-4ee2-a2de-bd8567e7a6e4',
      fieldUniversalIdentifier: EVENT_REQUEST_VENUE_FIELD_UNIVERSAL_IDENTIFIER
    }
  ]
});
