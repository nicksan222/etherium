import {
  OFFER_LINES_FIELD_UNIVERSAL_IDENTIFIER,
  OFFER_UNIVERSAL_IDENTIFIER
} from 'src/constants/offer';
import {
  OFFER_LINE_OFFER_FIELD_UNIVERSAL_IDENTIFIER,
  OFFER_LINE_UNIVERSAL_IDENTIFIER
} from 'src/constants/offer-line';
import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  objectUniversalIdentifier: OFFER_UNIVERSAL_IDENTIFIER,
  universalIdentifier: OFFER_LINES_FIELD_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'lines',
  label: 'Righe',
  icon: 'IconList',
  relationTargetObjectMetadataUniversalIdentifier: OFFER_LINE_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier: OFFER_LINE_OFFER_FIELD_UNIVERSAL_IDENTIFIER,
  universalSettings: { relationType: RelationType.ONE_TO_MANY }
});
