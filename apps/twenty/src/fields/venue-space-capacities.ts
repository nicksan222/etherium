import {
  SPACE_CAPACITY_SPACE_FIELD_UNIVERSAL_IDENTIFIER,
  SPACE_CAPACITY_UNIVERSAL_IDENTIFIER
} from 'src/constants/space-capacity';
import {
  VENUE_SPACE_CAPACITIES_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_SPACE_UNIVERSAL_IDENTIFIER
} from 'src/constants/venue-space';
import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  objectUniversalIdentifier: VENUE_SPACE_UNIVERSAL_IDENTIFIER,
  universalIdentifier: VENUE_SPACE_CAPACITIES_FIELD_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'capacities',
  label: 'Capienze',
  icon: 'IconUsersGroup',
  relationTargetObjectMetadataUniversalIdentifier: SPACE_CAPACITY_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier: SPACE_CAPACITY_SPACE_FIELD_UNIVERSAL_IDENTIFIER,
  universalSettings: { relationType: RelationType.ONE_TO_MANY }
});
