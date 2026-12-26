import {
  OFFER_LINE_DESCRIPTION_FIELD_UNIVERSAL_IDENTIFIER,
  OFFER_LINE_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
  OFFER_LINE_OFFER_FIELD_UNIVERSAL_IDENTIFIER,
  OFFER_LINE_QUANTITY_FIELD_UNIVERSAL_IDENTIFIER,
  OFFER_LINE_SORT_ORDER_FIELD_UNIVERSAL_IDENTIFIER,
  OFFER_LINE_UNIT_PRICE_FIELD_UNIVERSAL_IDENTIFIER,
  OFFER_LINE_UNIVERSAL_IDENTIFIER,
  OFFER_LINE_VAT_RATE_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/offer-line';
import { defineView } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: OFFER_LINE_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
  name: 'Riga dell’offerta: campi',
  objectUniversalIdentifier: OFFER_LINE_UNIVERSAL_IDENTIFIER,
  type: 'FIELDS_WIDGET',
  icon: 'IconListDetails',
  position: 0,
  fields: [
    {
      universalIdentifier: 'ca98029d-1bb6-4179-8609-f8055b5ac9bf',
      fieldMetadataUniversalIdentifier: OFFER_LINE_DESCRIPTION_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 240
    },
    {
      universalIdentifier: '93bc6b0f-c0af-40a3-bcfe-63770164cbcf',
      fieldMetadataUniversalIdentifier: OFFER_LINE_OFFER_FIELD_UNIVERSAL_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '446787d2-741c-4c86-88c8-a96c173a3e96',
      fieldMetadataUniversalIdentifier: OFFER_LINE_SORT_ORDER_FIELD_UNIVERSAL_IDENTIFIER,
      position: 2,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'afb052d0-593c-4b2c-b1d4-6ccf5b522097',
      fieldMetadataUniversalIdentifier: OFFER_LINE_QUANTITY_FIELD_UNIVERSAL_IDENTIFIER,
      position: 3,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '5bd1cbf1-3ff3-4a5c-af9a-cdb42cf80e1b',
      fieldMetadataUniversalIdentifier: OFFER_LINE_UNIT_PRICE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 4,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '6e16784f-be6b-42e3-b40f-2b5f56dd3afb',
      fieldMetadataUniversalIdentifier: OFFER_LINE_VAT_RATE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 5,
      isVisible: true,
      size: 160
    }
  ]
});
