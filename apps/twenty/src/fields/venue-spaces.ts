import {
  VENUE_SPACES_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_UNIVERSAL_IDENTIFIER
} from 'src/constants/venue';
import {
  VENUE_SPACE_UNIVERSAL_IDENTIFIER,
  VENUE_SPACE_VENUE_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/venue-space';
import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  objectUniversalIdentifier: VENUE_UNIVERSAL_IDENTIFIER,
  universalIdentifier: VENUE_SPACES_FIELD_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'spaces',
  label: 'Spazi',
  icon: 'IconDoor',
  relationTargetObjectMetadataUniversalIdentifier: VENUE_SPACE_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier: VENUE_SPACE_VENUE_FIELD_UNIVERSAL_IDENTIFIER,
  universalSettings: { relationType: RelationType.ONE_TO_MANY }
});
