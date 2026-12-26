import {
  EVENT_ROLE_PERSON_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_ROLE_UNIVERSAL_IDENTIFIER
} from 'src/constants/event-role';
import { PERSON_EVENT_ROLES_FIELD_UNIVERSAL_IDENTIFIER } from 'src/constants/person';
import { defineField, FieldType, RelationType, STANDARD_OBJECT } from 'twenty-sdk/define';

export default defineField({
  objectUniversalIdentifier: STANDARD_OBJECT.person.universalIdentifier,
  universalIdentifier: PERSON_EVENT_ROLES_FIELD_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'eventRoles',
  label: 'Ruoli negli eventi',
  icon: 'IconUserStar',
  relationTargetObjectMetadataUniversalIdentifier: EVENT_ROLE_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier: EVENT_ROLE_PERSON_FIELD_UNIVERSAL_IDENTIFIER,
  universalSettings: { relationType: RelationType.ONE_TO_MANY }
});
