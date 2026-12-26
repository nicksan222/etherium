import {
  OFFER_MARGIN_UNIVERSAL_IDENTIFIER,
  OFFER_MARGIN_OFFER_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/offer-margin';
import { defineIndex } from 'twenty-sdk/define';

/** One margin for each offer. */
export default defineIndex({
  universalIdentifier: 'c4aca3b9-78bb-4391-9889-f8cb97fad542',
  objectUniversalIdentifier: OFFER_MARGIN_UNIVERSAL_IDENTIFIER,
  isUnique: true,
  fields: [
    {
      universalIdentifier: '8f7c64d9-cc92-4166-ba12-f2e67d24e90c',
      fieldUniversalIdentifier: OFFER_MARGIN_OFFER_FIELD_UNIVERSAL_IDENTIFIER
    }
  ]
});
