import {
  OFFER_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  OFFER_OPPORTUNITY_FIELD_UNIVERSAL_IDENTIFIER,
  OFFER_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
  OFFER_UNIVERSAL_IDENTIFIER,
  OFFER_VALID_UNTIL_FIELD_UNIVERSAL_IDENTIFIER,
  OFFER_VERSION_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/offer';
import { defineView } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: 'cc60a2ad-a567-49b1-bf20-c9ba4fa40d0e',
  name: 'Offerte',
  objectUniversalIdentifier: OFFER_UNIVERSAL_IDENTIFIER,
  type: 'TABLE',
  icon: 'IconFileInvoice',
  position: 0,
  fields: [
    {
      universalIdentifier: 'a4bd06ab-d052-442a-9abf-8623bbe2bde5',
      fieldMetadataUniversalIdentifier: OFFER_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 240
    },
    {
      universalIdentifier: 'e18e0a06-19db-4345-bf20-acfd94eefa66',
      fieldMetadataUniversalIdentifier: OFFER_OPPORTUNITY_FIELD_UNIVERSAL_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'fb8ddd9a-6c7b-4b56-8fd5-ef5140d2874f',
      fieldMetadataUniversalIdentifier: OFFER_VERSION_FIELD_UNIVERSAL_IDENTIFIER,
      position: 2,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'bb618951-6864-4684-84f9-40fd7c6f910e',
      fieldMetadataUniversalIdentifier: OFFER_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
      position: 3,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'c5d95d66-c60f-4b99-b497-ca264dc2710a',
      fieldMetadataUniversalIdentifier: OFFER_VALID_UNTIL_FIELD_UNIVERSAL_IDENTIFIER,
      position: 4,
      isVisible: true,
      size: 160
    }
  ]
});
