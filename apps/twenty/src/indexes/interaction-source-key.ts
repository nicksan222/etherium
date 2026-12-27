import {
  INTERACTION_SOURCE_KEY_FIELD_UNIVERSAL_IDENTIFIER,
  INTERACTION_UNIVERSAL_IDENTIFIER
} from 'src/constants/interaction';
import { defineIndex } from 'twenty-sdk/define';

/** Records a message once, however many times an import or an agent reads it. */
export default defineIndex({
  universalIdentifier: 'c49d79b9-78e0-43d8-831c-1e41ebb17fed',
  objectUniversalIdentifier: INTERACTION_UNIVERSAL_IDENTIFIER,
  isUnique: true,
  fields: [
    {
      universalIdentifier: '51a738ad-0b10-4241-89ac-b780a65475ef',
      fieldUniversalIdentifier: INTERACTION_SOURCE_KEY_FIELD_UNIVERSAL_IDENTIFIER
    }
  ]
});
