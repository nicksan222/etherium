import {
  ZONE_COVERAGES_FIELD_UNIVERSAL_IDENTIFIER,
  ZONE_UNIVERSAL_IDENTIFIER
} from 'src/constants/zone';
import {
  ZONE_COVERAGE_UNIVERSAL_IDENTIFIER,
  ZONE_COVERAGE_ZONE_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/zone-coverage';
import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  objectUniversalIdentifier: ZONE_UNIVERSAL_IDENTIFIER,
  universalIdentifier: ZONE_COVERAGES_FIELD_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'coverages',
  label: 'Chi la copre',
  icon: 'IconMapPins',
  relationTargetObjectMetadataUniversalIdentifier: ZONE_COVERAGE_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier: ZONE_COVERAGE_ZONE_FIELD_UNIVERSAL_IDENTIFIER,
  universalSettings: { relationType: RelationType.ONE_TO_MANY }
});
