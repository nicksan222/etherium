import {
  VENUE_SOURCE_KEY_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_UNIVERSAL_IDENTIFIER
} from 'src/constants/venue';
import { defineIndex } from 'twenty-sdk/define';

/** Lets a search that runs again find the same venue without adding it twice. */
export default defineIndex({
  universalIdentifier: 'cd3fbdaa-8960-4136-b9a9-c5d5a8d545d7',
  objectUniversalIdentifier: VENUE_UNIVERSAL_IDENTIFIER,
  isUnique: true,
  fields: [
    {
      universalIdentifier: '2359665c-ddec-42d5-9c73-83dd99e981f8',
      fieldUniversalIdentifier: VENUE_SOURCE_KEY_FIELD_UNIVERSAL_IDENTIFIER
    }
  ]
});
