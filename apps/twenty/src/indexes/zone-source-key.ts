import {
  ZONE_SOURCE_KEY_FIELD_UNIVERSAL_IDENTIFIER,
  ZONE_UNIVERSAL_IDENTIFIER
} from 'src/constants/zone';
import { defineIndex } from 'twenty-sdk/define';

/** Lets two installations at once add each preset zone only once. */
export default defineIndex({
  universalIdentifier: 'd2afacbf-634f-48f4-92bc-132b4b6d767e',
  objectUniversalIdentifier: ZONE_UNIVERSAL_IDENTIFIER,
  isUnique: true,
  fields: [
    {
      universalIdentifier: 'aff0be7d-a1ae-40b9-98d4-441eca12b5fc',
      fieldUniversalIdentifier: ZONE_SOURCE_KEY_FIELD_UNIVERSAL_IDENTIFIER
    }
  ]
});
