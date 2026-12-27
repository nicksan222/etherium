import {
  INTERACTION_PERSON_FIELD_UNIVERSAL_IDENTIFIER,
  INTERACTION_UNIVERSAL_IDENTIFIER
} from 'src/constants/interaction';
import { PERSON_INTERACTIONS_FIELD_UNIVERSAL_IDENTIFIER } from 'src/constants/person';
import { defineField, FieldType, RelationType, STANDARD_OBJECT } from 'twenty-sdk/define';

export default defineField({
  objectUniversalIdentifier: STANDARD_OBJECT.person.universalIdentifier,
  universalIdentifier: PERSON_INTERACTIONS_FIELD_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'interactions',
  label: 'Interazioni',
  icon: 'IconMessages',
  relationTargetObjectMetadataUniversalIdentifier: INTERACTION_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier: INTERACTION_PERSON_FIELD_UNIVERSAL_IDENTIFIER,
  universalSettings: { relationType: RelationType.ONE_TO_MANY }
});
