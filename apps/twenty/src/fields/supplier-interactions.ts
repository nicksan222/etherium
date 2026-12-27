import {
  INTERACTION_SUPPLIER_FIELD_UNIVERSAL_IDENTIFIER,
  INTERACTION_UNIVERSAL_IDENTIFIER
} from 'src/constants/interaction';
import {
  SUPPLIER_INTERACTIONS_FIELD_UNIVERSAL_IDENTIFIER,
  SUPPLIER_UNIVERSAL_IDENTIFIER
} from 'src/constants/supplier';
import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  objectUniversalIdentifier: SUPPLIER_UNIVERSAL_IDENTIFIER,
  universalIdentifier: SUPPLIER_INTERACTIONS_FIELD_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'interactions',
  label: 'Interazioni',
  icon: 'IconMessages',
  relationTargetObjectMetadataUniversalIdentifier: INTERACTION_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier: INTERACTION_SUPPLIER_FIELD_UNIVERSAL_IDENTIFIER,
  universalSettings: { relationType: RelationType.ONE_TO_MANY }
});
