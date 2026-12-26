import { OFFER_LINES_VIEW_UNIVERSAL_IDENTIFIER } from 'src/constants/offer';
import {
  OFFER_LINE_DESCRIPTION_FIELD_UNIVERSAL_IDENTIFIER,
  OFFER_LINE_OFFER_FIELD_UNIVERSAL_IDENTIFIER,
  OFFER_LINE_QUANTITY_FIELD_UNIVERSAL_IDENTIFIER,
  OFFER_LINE_SORT_ORDER_FIELD_UNIVERSAL_IDENTIFIER,
  OFFER_LINE_UNIT_PRICE_FIELD_UNIVERSAL_IDENTIFIER,
  OFFER_LINE_UNIVERSAL_IDENTIFIER,
  OFFER_LINE_VAT_RATE_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/offer-line';
import { defineView } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: OFFER_LINES_VIEW_UNIVERSAL_IDENTIFIER,
  name: 'Voci',
  objectUniversalIdentifier: OFFER_LINE_UNIVERSAL_IDENTIFIER,
  type: 'TABLE_WIDGET',
  icon: 'IconListDetails',
  position: 0,
  fields: [
    {
      universalIdentifier: 'e3bcda77-8105-4011-a180-7d49446bf67a',
      fieldMetadataUniversalIdentifier: OFFER_LINE_DESCRIPTION_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 220
    },
    {
      universalIdentifier: '7b75b8ed-fe4c-42c3-a2b8-3e61d5fb89a0',
      fieldMetadataUniversalIdentifier: OFFER_LINE_QUANTITY_FIELD_UNIVERSAL_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: '58c6de7b-de7d-43b4-9579-ce2763fd8d83',
      fieldMetadataUniversalIdentifier: OFFER_LINE_UNIT_PRICE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 2,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: '21f0c190-f560-4c0d-ba2a-0f940ed13946',
      fieldMetadataUniversalIdentifier: OFFER_LINE_VAT_RATE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 3,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: '9f8eba02-0c78-417d-98ae-2991741d8422',
      fieldMetadataUniversalIdentifier: OFFER_LINE_SORT_ORDER_FIELD_UNIVERSAL_IDENTIFIER,
      position: 4,
      isVisible: true,
      size: 150
    }
  ],
  filters: [
    {
      universalIdentifier: 'e4c68d3f-ccbc-4021-85f5-c618d1af25e5',
      fieldMetadataUniversalIdentifier: OFFER_LINE_OFFER_FIELD_UNIVERSAL_IDENTIFIER,
      operand: 'IS',
      value: { selectedRecordIds: [], isCurrentRecordSelected: true }
    }
  ],
  sorts: [
    {
      universalIdentifier: '3d94f18e-5ae1-4f65-8926-41babdaf80d9',
      fieldMetadataUniversalIdentifier: OFFER_LINE_SORT_ORDER_FIELD_UNIVERSAL_IDENTIFIER,
      direction: 'ASC'
    }
  ]
});
