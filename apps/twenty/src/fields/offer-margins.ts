import {
  OFFER_MARGINS_FIELD_UNIVERSAL_IDENTIFIER,
  OFFER_UNIVERSAL_IDENTIFIER
} from 'src/constants/offer';
import {
  OFFER_MARGIN_OFFER_FIELD_UNIVERSAL_IDENTIFIER,
  OFFER_MARGIN_UNIVERSAL_IDENTIFIER
} from 'src/constants/offer-margin';
import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  objectUniversalIdentifier: OFFER_UNIVERSAL_IDENTIFIER,
  universalIdentifier: OFFER_MARGINS_FIELD_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'margins',
  label: 'Margine',
  icon: 'IconChartPie',
  relationTargetObjectMetadataUniversalIdentifier: OFFER_MARGIN_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier: OFFER_MARGIN_OFFER_FIELD_UNIVERSAL_IDENTIFIER,
  universalSettings: { relationType: RelationType.ONE_TO_MANY }
});
