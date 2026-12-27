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
  universalIdentifier: '4767a9df-7f92-4c62-b525-6bcf50f57b2b',
  name: 'Righe delle offerte',
  objectUniversalIdentifier: OFFER_LINE_UNIVERSAL_IDENTIFIER,
  type: 'TABLE',
  icon: 'IconListDetails',
  position: 0,
  fields: [
    {
      universalIdentifier: 'a47924cd-5fb8-425f-aee3-7f34570e927c',
      fieldMetadataUniversalIdentifier: OFFER_LINE_DESCRIPTION_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 240
    },
    {
      universalIdentifier: '4b443f79-dc58-47df-ba8b-14ed7d42c1e0',
      fieldMetadataUniversalIdentifier: OFFER_LINE_OFFER_FIELD_UNIVERSAL_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '3b03b329-e8aa-4f3d-8270-4b592fb56f62',
      fieldMetadataUniversalIdentifier: OFFER_LINE_SORT_ORDER_FIELD_UNIVERSAL_IDENTIFIER,
      position: 2,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '352580aa-28df-4d87-85c4-9c2da5cbcb5c',
      fieldMetadataUniversalIdentifier: OFFER_LINE_QUANTITY_FIELD_UNIVERSAL_IDENTIFIER,
      position: 3,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '83e5b1a7-1111-484c-9ed0-0ffe8107bea4',
      fieldMetadataUniversalIdentifier: OFFER_LINE_UNIT_PRICE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 4,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '7b0e50e6-3cf1-487c-bf5f-8288a2e37700',
      fieldMetadataUniversalIdentifier: OFFER_LINE_VAT_RATE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 5,
      isVisible: true,
      size: 160
    }
  ]
});
