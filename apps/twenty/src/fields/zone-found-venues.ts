import {
  FOUND_VENUE_UNIVERSAL_IDENTIFIER,
  FOUND_VENUE_ZONE_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/found-venue';
import {
  ZONE_FOUND_VENUES_FIELD_UNIVERSAL_IDENTIFIER,
  ZONE_UNIVERSAL_IDENTIFIER
} from 'src/constants/zone';
import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  objectUniversalIdentifier: ZONE_UNIVERSAL_IDENTIFIER,
  universalIdentifier: ZONE_FOUND_VENUES_FIELD_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'foundVenues',
  label: 'Sedi trovate sul web',
  icon: 'IconMapSearch',
  relationTargetObjectMetadataUniversalIdentifier: FOUND_VENUE_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier: FOUND_VENUE_ZONE_FIELD_UNIVERSAL_IDENTIFIER,
  universalSettings: { relationType: RelationType.ONE_TO_MANY }
});
