import {
  SENT_OFFER_ACCEPTANCE_EVIDENCE_FIELD_UNIVERSAL_IDENTIFIER,
  SENT_OFFER_ACCEPTED_AT_FIELD_UNIVERSAL_IDENTIFIER,
  SENT_OFFER_ACCEPTED_BY_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  SENT_OFFER_DOCUMENT_FIELD_UNIVERSAL_IDENTIFIER,
  SENT_OFFER_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
  SENT_OFFER_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  SENT_OFFER_OFFER_FIELD_UNIVERSAL_IDENTIFIER,
  SENT_OFFER_RECIPIENT_FIELD_UNIVERSAL_IDENTIFIER,
  SENT_OFFER_SENT_AT_FIELD_UNIVERSAL_IDENTIFIER,
  SENT_OFFER_UNIVERSAL_IDENTIFIER,
  SENT_OFFER_VALID_UNTIL_FIELD_UNIVERSAL_IDENTIFIER,
  SENT_OFFER_VERSION_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/sent-offer';
import { defineView } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: SENT_OFFER_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
  name: 'Offerta inviata: campi',
  objectUniversalIdentifier: SENT_OFFER_UNIVERSAL_IDENTIFIER,
  type: 'FIELDS_WIDGET',
  icon: 'IconListDetails',
  position: 0,
  fields: [
    {
      universalIdentifier: '20f42fcc-0e34-4bcc-ba90-e45c2adce0f7',
      fieldMetadataUniversalIdentifier: SENT_OFFER_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 240
    },
    {
      universalIdentifier: 'f2eb5638-2aac-48e7-afac-392e84528393',
      fieldMetadataUniversalIdentifier: SENT_OFFER_OFFER_FIELD_UNIVERSAL_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'e9f3ba42-c53a-4f4f-83ea-f599ccd7f1e0',
      fieldMetadataUniversalIdentifier: SENT_OFFER_VERSION_FIELD_UNIVERSAL_IDENTIFIER,
      position: 2,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '8c46bc06-f7a0-424f-b101-29ef7ffa51db',
      fieldMetadataUniversalIdentifier: SENT_OFFER_DOCUMENT_FIELD_UNIVERSAL_IDENTIFIER,
      position: 3,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '5403ec49-6195-45bd-8279-551d87a52b51',
      fieldMetadataUniversalIdentifier: SENT_OFFER_RECIPIENT_FIELD_UNIVERSAL_IDENTIFIER,
      position: 4,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'd077f55c-329c-4aac-bfe0-7a6607b27ec6',
      fieldMetadataUniversalIdentifier: SENT_OFFER_VALID_UNTIL_FIELD_UNIVERSAL_IDENTIFIER,
      position: 5,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '4cdb9f77-8564-480d-b3b0-92796bf27739',
      fieldMetadataUniversalIdentifier: SENT_OFFER_SENT_AT_FIELD_UNIVERSAL_IDENTIFIER,
      position: 6,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '92ac3611-7d4e-4dd5-b832-d21f67de87c0',
      fieldMetadataUniversalIdentifier: SENT_OFFER_ACCEPTED_AT_FIELD_UNIVERSAL_IDENTIFIER,
      position: 7,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '5340e60a-98e0-4774-b735-8ea47bdc87a6',
      fieldMetadataUniversalIdentifier: SENT_OFFER_ACCEPTED_BY_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      position: 8,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'b9db8bd6-8cec-4e02-9487-16c0ed381d63',
      fieldMetadataUniversalIdentifier: SENT_OFFER_ACCEPTANCE_EVIDENCE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 9,
      isVisible: true,
      size: 160
    }
  ]
});
