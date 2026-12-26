import {
  SPACE_CAPACITY_UNIVERSAL_IDENTIFIER,
  SPACE_CAPACITY_LAYOUT_FIELD_UNIVERSAL_IDENTIFIER,
  SPACE_CAPACITY_SPACE_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/space-capacity';
import { defineIndex } from 'twenty-sdk/define';

/** One capacity for each layout of a space, or nobody knows which one counts. */
export default defineIndex({
  universalIdentifier: 'e4798e9e-3c24-4000-9404-32894432e400',
  objectUniversalIdentifier: SPACE_CAPACITY_UNIVERSAL_IDENTIFIER,
  isUnique: true,
  fields: [
    {
      universalIdentifier: '09a0ca4d-900c-47bc-b7fa-14906a81b410',
      fieldUniversalIdentifier: SPACE_CAPACITY_SPACE_FIELD_UNIVERSAL_IDENTIFIER
    },
    {
      universalIdentifier: '86b1a88b-f496-42d5-b67c-77dfc6fad6e0',
      fieldUniversalIdentifier: SPACE_CAPACITY_LAYOUT_FIELD_UNIVERSAL_IDENTIFIER
    }
  ]
});
