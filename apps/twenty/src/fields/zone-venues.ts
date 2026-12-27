import {
  VENUE_UNIVERSAL_IDENTIFIER,
  VENUE_ZONE_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/venue';
import {
  ZONE_UNIVERSAL_IDENTIFIER,
  ZONE_VENUES_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/zone';
import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  objectUniversalIdentifier: ZONE_UNIVERSAL_IDENTIFIER,
  universalIdentifier: ZONE_VENUES_FIELD_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'venues',
  label: 'Sedi',
  icon: 'IconBuildingCastle',
  relationTargetObjectMetadataUniversalIdentifier: VENUE_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier: VENUE_ZONE_FIELD_UNIVERSAL_IDENTIFIER,
  universalSettings: { relationType: RelationType.ONE_TO_MANY }
});
