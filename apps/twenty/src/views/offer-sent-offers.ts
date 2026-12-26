import { OFFER_SENT_OFFERS_VIEW_UNIVERSAL_IDENTIFIER } from 'src/constants/offer';
import {
  SENT_OFFER_ACCEPTED_AT_FIELD_UNIVERSAL_IDENTIFIER,
  SENT_OFFER_DOCUMENT_FIELD_UNIVERSAL_IDENTIFIER,
  SENT_OFFER_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  SENT_OFFER_OFFER_FIELD_UNIVERSAL_IDENTIFIER,
  SENT_OFFER_RECIPIENT_FIELD_UNIVERSAL_IDENTIFIER,
  SENT_OFFER_SENT_AT_FIELD_UNIVERSAL_IDENTIFIER,
  SENT_OFFER_UNIVERSAL_IDENTIFIER,
  SENT_OFFER_VALID_UNTIL_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/sent-offer';
import { defineView } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: OFFER_SENT_OFFERS_VIEW_UNIVERSAL_IDENTIFIER,
  name: 'Offerte inviate',
  objectUniversalIdentifier: SENT_OFFER_UNIVERSAL_IDENTIFIER,
  type: 'TABLE_WIDGET',
  icon: 'IconMailForward',
  position: 0,
  fields: [
    {
      universalIdentifier: '11fcfc17-25f9-4073-95c1-70dd7b4f515c',
      fieldMetadataUniversalIdentifier: SENT_OFFER_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 220
    },
    {
      universalIdentifier: '6cce6fea-a323-4b59-972c-8b8ee7fe5d0a',
      fieldMetadataUniversalIdentifier: SENT_OFFER_DOCUMENT_FIELD_UNIVERSAL_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: '6bf48241-5650-4c43-a40d-c01061a5cc2e',
      fieldMetadataUniversalIdentifier: SENT_OFFER_RECIPIENT_FIELD_UNIVERSAL_IDENTIFIER,
      position: 2,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: '05867e73-6df3-4e29-9658-c6ef09c9993f',
      fieldMetadataUniversalIdentifier: SENT_OFFER_SENT_AT_FIELD_UNIVERSAL_IDENTIFIER,
      position: 3,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: '05b21b72-513c-4a80-ad2e-63c6a5e5cd70',
      fieldMetadataUniversalIdentifier: SENT_OFFER_VALID_UNTIL_FIELD_UNIVERSAL_IDENTIFIER,
      position: 4,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: '56937e25-35ba-4aad-a24d-f8a804b504ff',
      fieldMetadataUniversalIdentifier: SENT_OFFER_ACCEPTED_AT_FIELD_UNIVERSAL_IDENTIFIER,
      position: 5,
      isVisible: true,
      size: 150
    }
  ],
  filters: [
    {
      universalIdentifier: '41af4432-97dd-4ece-b8f8-325d24f392f6',
      fieldMetadataUniversalIdentifier: SENT_OFFER_OFFER_FIELD_UNIVERSAL_IDENTIFIER,
      operand: 'IS',
      value: { selectedRecordIds: [], isCurrentRecordSelected: true }
    }
  ],
  sorts: [
    {
      universalIdentifier: 'f963139b-699c-44de-9e52-6acb31feba3f',
      fieldMetadataUniversalIdentifier: SENT_OFFER_SENT_AT_FIELD_UNIVERSAL_IDENTIFIER,
      direction: 'ASC'
    }
  ]
});
