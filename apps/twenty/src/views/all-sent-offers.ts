import {
  SENT_OFFER_ACCEPTANCE_EVIDENCE_FIELD_UNIVERSAL_IDENTIFIER,
  SENT_OFFER_ACCEPTED_AT_FIELD_UNIVERSAL_IDENTIFIER,
  SENT_OFFER_ACCEPTED_BY_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  SENT_OFFER_DOCUMENT_FIELD_UNIVERSAL_IDENTIFIER,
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
  universalIdentifier: '747e5f8e-7df6-4a6d-a081-523be67ca9a6',
  name: 'Offerte inviate',
  objectUniversalIdentifier: SENT_OFFER_UNIVERSAL_IDENTIFIER,
  type: 'TABLE',
  icon: 'IconListDetails',
  position: 0,
  fields: [
    {
      universalIdentifier: '3414594d-30b9-4300-9125-e91bf5abe44d',
      fieldMetadataUniversalIdentifier: SENT_OFFER_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 240
    },
    {
      universalIdentifier: '64260829-2a8c-431b-8c64-299cbe8b2879',
      fieldMetadataUniversalIdentifier: SENT_OFFER_OFFER_FIELD_UNIVERSAL_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'de4f166c-56a3-4e7a-9726-c794e5b4e7a3',
      fieldMetadataUniversalIdentifier: SENT_OFFER_VERSION_FIELD_UNIVERSAL_IDENTIFIER,
      position: 2,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'de3732a4-3a74-4562-abfb-d856f38c234c',
      fieldMetadataUniversalIdentifier: SENT_OFFER_DOCUMENT_FIELD_UNIVERSAL_IDENTIFIER,
      position: 3,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '2a228cc0-cd00-4a89-8eaa-bb36ac908d56',
      fieldMetadataUniversalIdentifier: SENT_OFFER_RECIPIENT_FIELD_UNIVERSAL_IDENTIFIER,
      position: 4,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '1f11e39c-199d-40db-b038-39fb3b5fe1a5',
      fieldMetadataUniversalIdentifier: SENT_OFFER_VALID_UNTIL_FIELD_UNIVERSAL_IDENTIFIER,
      position: 5,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'ab31cd73-928a-47f1-ba97-93aa4f8ef303',
      fieldMetadataUniversalIdentifier: SENT_OFFER_SENT_AT_FIELD_UNIVERSAL_IDENTIFIER,
      position: 6,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '8da4474f-931a-4de8-90a7-ccfecf2796a0',
      fieldMetadataUniversalIdentifier: SENT_OFFER_ACCEPTED_AT_FIELD_UNIVERSAL_IDENTIFIER,
      position: 7,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '5d1e2f80-6116-4782-8d46-925a24058694',
      fieldMetadataUniversalIdentifier: SENT_OFFER_ACCEPTED_BY_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      position: 8,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '0019563c-a36d-4e04-9810-542fde0bb248',
      fieldMetadataUniversalIdentifier: SENT_OFFER_ACCEPTANCE_EVIDENCE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 9,
      isVisible: true,
      size: 160
    }
  ]
});
