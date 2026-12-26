import { COMPANY_EVENT_ROLES_FIELD_UNIVERSAL_IDENTIFIER } from 'src/constants/company';
import {
  EVENT_ROLE_COMPANY_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_ROLE_UNIVERSAL_IDENTIFIER
} from 'src/constants/event-role';
import { defineField, FieldType, RelationType, STANDARD_OBJECT } from 'twenty-sdk/define';

export default defineField({
  objectUniversalIdentifier: STANDARD_OBJECT.company.universalIdentifier,
  universalIdentifier: COMPANY_EVENT_ROLES_FIELD_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'eventRoles',
  label: 'Ruoli negli eventi',
  icon: 'IconUserStar',
  relationTargetObjectMetadataUniversalIdentifier: EVENT_ROLE_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier: EVENT_ROLE_COMPANY_FIELD_UNIVERSAL_IDENTIFIER,
  universalSettings: { relationType: RelationType.ONE_TO_MANY }
});
