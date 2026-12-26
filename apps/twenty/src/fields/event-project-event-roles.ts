import {
  EVENT_PROJECT_EVENT_ROLES_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_PROJECT_UNIVERSAL_IDENTIFIER
} from 'src/constants/event-project';
import {
  EVENT_ROLE_EVENT_PROJECT_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_ROLE_UNIVERSAL_IDENTIFIER
} from 'src/constants/event-role';
import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  objectUniversalIdentifier: EVENT_PROJECT_UNIVERSAL_IDENTIFIER,
  universalIdentifier: EVENT_PROJECT_EVENT_ROLES_FIELD_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'eventRoles',
  label: 'Ruoli',
  icon: 'IconUserStar',
  relationTargetObjectMetadataUniversalIdentifier: EVENT_ROLE_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier:
    EVENT_ROLE_EVENT_PROJECT_FIELD_UNIVERSAL_IDENTIFIER,
  universalSettings: { relationType: RelationType.ONE_TO_MANY }
});
