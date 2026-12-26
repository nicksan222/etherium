import {
  OFFER_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
  OFFER_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  OFFER_OPPORTUNITY_FIELD_UNIVERSAL_IDENTIFIER,
  OFFER_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
  OFFER_TERMS_FIELD_UNIVERSAL_IDENTIFIER,
  OFFER_UNIVERSAL_IDENTIFIER,
  OFFER_VALID_UNTIL_FIELD_UNIVERSAL_IDENTIFIER,
  OFFER_VERSION_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/offer';
import { defineView } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: OFFER_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
  name: 'Offerta: campi',
  objectUniversalIdentifier: OFFER_UNIVERSAL_IDENTIFIER,
  type: 'FIELDS_WIDGET',
  icon: 'IconListDetails',
  position: 0,
  fields: [
    {
      universalIdentifier: '76081f56-304c-4248-8957-7790e940bb31',
      fieldMetadataUniversalIdentifier: OFFER_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 240
    },
    {
      universalIdentifier: 'beb86376-0424-42e6-b596-1360620cafe7',
      fieldMetadataUniversalIdentifier: OFFER_OPPORTUNITY_FIELD_UNIVERSAL_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '4ee91187-2d7b-4141-ae72-c72ee8ba5f10',
      fieldMetadataUniversalIdentifier: OFFER_VERSION_FIELD_UNIVERSAL_IDENTIFIER,
      position: 2,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'a8110042-60d4-4e31-969a-a9c68f5ab9c1',
      fieldMetadataUniversalIdentifier: OFFER_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
      position: 3,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'a4a9636a-853a-4e68-ac1d-5e7bf9af9759',
      fieldMetadataUniversalIdentifier: OFFER_VALID_UNTIL_FIELD_UNIVERSAL_IDENTIFIER,
      position: 4,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '75f5896e-1854-4434-b000-83eedd4c4274',
      fieldMetadataUniversalIdentifier: OFFER_TERMS_FIELD_UNIVERSAL_IDENTIFIER,
      position: 5,
      isVisible: true,
      size: 160
    }
  ]
});
