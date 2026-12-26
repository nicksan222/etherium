import {
  SENT_OFFER_UNIVERSAL_IDENTIFIER,
  SENT_OFFER_OFFER_FIELD_UNIVERSAL_IDENTIFIER,
  SENT_OFFER_VERSION_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/sent-offer';
import { defineIndex } from 'twenty-sdk/define';

/** Each version of an offer is sent once. */
export default defineIndex({
  universalIdentifier: '0e335aea-02a4-4ad8-b752-5b05a3b566b8',
  objectUniversalIdentifier: SENT_OFFER_UNIVERSAL_IDENTIFIER,
  isUnique: true,
  fields: [
    {
      universalIdentifier: '0d24e373-2a1a-490c-8a9e-615b3fc8ddcc',
      fieldUniversalIdentifier: SENT_OFFER_OFFER_FIELD_UNIVERSAL_IDENTIFIER
    },
    {
      universalIdentifier: 'ecb90d8d-532c-4521-9978-022e58544d69',
      fieldUniversalIdentifier: SENT_OFFER_VERSION_FIELD_UNIVERSAL_IDENTIFIER
    }
  ]
});
