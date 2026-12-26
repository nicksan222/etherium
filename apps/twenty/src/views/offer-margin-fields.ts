import {
  OFFER_MARGIN_ESTIMATED_COST_FIELD_UNIVERSAL_IDENTIFIER,
  OFFER_MARGIN_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
  OFFER_MARGIN_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  OFFER_MARGIN_OFFER_FIELD_UNIVERSAL_IDENTIFIER,
  OFFER_MARGIN_UNIVERSAL_IDENTIFIER
} from 'src/constants/offer-margin';
import { defineView } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: OFFER_MARGIN_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
  name: 'Margine dell’offerta: campi',
  objectUniversalIdentifier: OFFER_MARGIN_UNIVERSAL_IDENTIFIER,
  type: 'FIELDS_WIDGET',
  icon: 'IconListDetails',
  position: 0,
  fields: [
    {
      universalIdentifier: '5d8769a8-32a4-4c10-9c53-84332226e750',
      fieldMetadataUniversalIdentifier: OFFER_MARGIN_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 240
    },
    {
      universalIdentifier: '86ce8bfe-c064-4893-88af-5db6c37281d0',
      fieldMetadataUniversalIdentifier: OFFER_MARGIN_OFFER_FIELD_UNIVERSAL_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '50d5e29c-32da-400d-9822-dd28ee7b05ba',
      fieldMetadataUniversalIdentifier: OFFER_MARGIN_ESTIMATED_COST_FIELD_UNIVERSAL_IDENTIFIER,
      position: 2,
      isVisible: true,
      size: 160
    }
  ]
});
