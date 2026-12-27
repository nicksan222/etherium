import {
  VENUE_UNIVERSAL_IDENTIFIER,
  VENUE_ZONES_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/venue';
import {
  ZONE_COVERAGE_UNIVERSAL_IDENTIFIER,
  ZONE_COVERAGE_VENUE_FIELD_UNIVERSAL_IDENTIFIER,
  ZONE_COVERAGE_ZONE_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/zone-coverage';
import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  objectUniversalIdentifier: VENUE_UNIVERSAL_IDENTIFIER,
  universalIdentifier: VENUE_ZONES_FIELD_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'zones',
  label: 'Zone',
  description: 'Le zone che copre',
  icon: 'IconMapPin',
  relationTargetObjectMetadataUniversalIdentifier: ZONE_COVERAGE_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier: ZONE_COVERAGE_VENUE_FIELD_UNIVERSAL_IDENTIFIER,
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
    junctionTargetFieldUniversalIdentifier: ZONE_COVERAGE_ZONE_FIELD_UNIVERSAL_IDENTIFIER
  }
});
