import {
  INTERACTION_UNIVERSAL_IDENTIFIER,
  INTERACTION_VENUE_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/interaction';
import {
  VENUE_INTERACTIONS_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_UNIVERSAL_IDENTIFIER
} from 'src/constants/venue';
import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  objectUniversalIdentifier: VENUE_UNIVERSAL_IDENTIFIER,
  universalIdentifier: VENUE_INTERACTIONS_FIELD_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'interactions',
  label: 'Interazioni',
  icon: 'IconMessages',
  relationTargetObjectMetadataUniversalIdentifier: INTERACTION_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier: INTERACTION_VENUE_FIELD_UNIVERSAL_IDENTIFIER,
  universalSettings: { relationType: RelationType.ONE_TO_MANY }
});
