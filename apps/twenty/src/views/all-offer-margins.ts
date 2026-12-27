import {
  OFFER_MARGIN_ESTIMATED_COST_FIELD_UNIVERSAL_IDENTIFIER,
  OFFER_MARGIN_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  OFFER_MARGIN_OFFER_FIELD_UNIVERSAL_IDENTIFIER,
  OFFER_MARGIN_UNIVERSAL_IDENTIFIER
} from 'src/constants/offer-margin';
import { defineView } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: 'c398a46d-16e7-4761-962a-92c3f5eaead7',
  name: 'Margini delle offerte',
  objectUniversalIdentifier: OFFER_MARGIN_UNIVERSAL_IDENTIFIER,
  type: 'TABLE',
  icon: 'IconListDetails',
  position: 0,
  fields: [
    {
      universalIdentifier: '9e18a5b2-b7da-47d6-9086-d1349bcabdf0',
      fieldMetadataUniversalIdentifier: OFFER_MARGIN_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 240
    },
    {
      universalIdentifier: 'ea585de2-729c-4ead-b2e3-6eb33a171dd2',
      fieldMetadataUniversalIdentifier: OFFER_MARGIN_OFFER_FIELD_UNIVERSAL_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '83cbf4a8-cbc1-4cbd-b64a-8af40af065ee',
      fieldMetadataUniversalIdentifier: OFFER_MARGIN_ESTIMATED_COST_FIELD_UNIVERSAL_IDENTIFIER,
      position: 2,
      isVisible: true,
      size: 160
    }
  ]
});
