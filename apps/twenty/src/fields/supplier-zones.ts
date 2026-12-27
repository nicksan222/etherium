import {
  SUPPLIER_UNIVERSAL_IDENTIFIER,
  SUPPLIER_ZONES_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/supplier';
import {
  ZONE_COVERAGE_SUPPLIER_FIELD_UNIVERSAL_IDENTIFIER,
  ZONE_COVERAGE_UNIVERSAL_IDENTIFIER,
  ZONE_COVERAGE_ZONE_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/zone-coverage';
import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  objectUniversalIdentifier: SUPPLIER_UNIVERSAL_IDENTIFIER,
  universalIdentifier: SUPPLIER_ZONES_FIELD_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'zones',
  label: 'Zone',
  description: 'Le zone che copre',
  icon: 'IconMapPin',
  relationTargetObjectMetadataUniversalIdentifier: ZONE_COVERAGE_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier: ZONE_COVERAGE_SUPPLIER_FIELD_UNIVERSAL_IDENTIFIER,
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
    junctionTargetFieldUniversalIdentifier: ZONE_COVERAGE_ZONE_FIELD_UNIVERSAL_IDENTIFIER
  }
});
