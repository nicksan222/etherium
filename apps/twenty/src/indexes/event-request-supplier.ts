import {
  EVENT_REQUEST_EVENT_PROJECT_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_SUPPLIER_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_UNIVERSAL_IDENTIFIER
} from 'src/constants/event-request';
import { defineIndex } from 'twenty-sdk/define';

/** An event asks a supplier once, so nobody writes to it twice for the same thing. */
export default defineIndex({
  universalIdentifier: 'a2bcfc1e-7e13-40db-b834-af251c971225',
  objectUniversalIdentifier: EVENT_REQUEST_UNIVERSAL_IDENTIFIER,
  isUnique: true,
  fields: [
    {
      universalIdentifier: '6a138b7d-eefe-4a33-8b5b-f847fbd5c11e',
      fieldUniversalIdentifier: EVENT_REQUEST_EVENT_PROJECT_FIELD_UNIVERSAL_IDENTIFIER
    },
    {
      universalIdentifier: '7e429192-150f-43e9-a61e-198b8bf3eacb',
      fieldUniversalIdentifier: EVENT_REQUEST_SUPPLIER_FIELD_UNIVERSAL_IDENTIFIER
    }
  ]
});
