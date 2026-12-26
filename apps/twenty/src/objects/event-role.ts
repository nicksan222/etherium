import { COMPANY_EVENT_ROLES_FIELD_UNIVERSAL_IDENTIFIER } from 'src/constants/company';
import {
  EVENT_PROJECT_EVENT_ROLES_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_PROJECT_UNIVERSAL_IDENTIFIER
} from 'src/constants/event-project';
import {
  EVENT_ROLE_COMPANY_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_ROLE_EVENT_PROJECT_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_ROLE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_ROLE_PART_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_ROLE_PERSON_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_ROLE_UNIVERSAL_IDENTIFIER
} from 'src/constants/event-role';
import { PERSON_EVENT_ROLES_FIELD_UNIVERSAL_IDENTIFIER } from 'src/constants/person';
import {
  defineObject,
  FieldType,
  OnDeleteAction,
  RelationType,
  STANDARD_OBJECT
} from 'twenty-sdk/define';

export default defineObject({
  universalIdentifier: EVENT_ROLE_UNIVERSAL_IDENTIFIER,
  nameSingular: 'eventRole',
  namePlural: 'eventRoles',
  labelSingular: 'Ruolo nell’evento',
  labelPlural: 'Ruoli negli eventi',
  description: 'Chi partecipa a un evento e con quale ruolo.',
  icon: 'IconUserStar',
  labelIdentifierFieldMetadataUniversalIdentifier: EVENT_ROLE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  fields: [
    {
      universalIdentifier: EVENT_ROLE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'name',
      label: 'Nome',
      icon: 'IconAbc'
    },
    {
      universalIdentifier: EVENT_ROLE_EVENT_PROJECT_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.RELATION,
      name: 'eventProject',
      label: 'Evento',
      icon: 'IconCalendarEvent',
      relationTargetObjectMetadataUniversalIdentifier: EVENT_PROJECT_UNIVERSAL_IDENTIFIER,
      relationTargetFieldMetadataUniversalIdentifier:
        EVENT_PROJECT_EVENT_ROLES_FIELD_UNIVERSAL_IDENTIFIER,
      universalSettings: {
        relationType: RelationType.MANY_TO_ONE,
        onDelete: OnDeleteAction.CASCADE,
        joinColumnName: 'eventProjectId'
      }
    },
    {
      universalIdentifier: EVENT_ROLE_PART_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.SELECT,
      name: 'part',
      label: 'Ruolo',
      icon: 'IconUserStar',
      options: [
        { value: 'CLIENT', label: 'Committente', color: 'gray', position: 0 },
        { value: 'COUPLE', label: 'Sposi', color: 'blue', position: 1 },
        { value: 'PLANNER', label: 'Organizzatore', color: 'green', position: 2 },
        { value: 'EXHIBITOR', label: 'Espositore', color: 'orange', position: 3 },
        { value: 'SPONSOR', label: 'Sponsor', color: 'red', position: 4 },
        { value: 'ARTIST', label: 'Artista', color: 'purple', position: 5 }
      ]
    },
    {
      universalIdentifier: EVENT_ROLE_PERSON_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.RELATION,
      name: 'person',
      label: 'Persona',
      icon: 'IconUser',
      relationTargetObjectMetadataUniversalIdentifier: STANDARD_OBJECT.person.universalIdentifier,
      relationTargetFieldMetadataUniversalIdentifier: PERSON_EVENT_ROLES_FIELD_UNIVERSAL_IDENTIFIER,
      universalSettings: {
        relationType: RelationType.MANY_TO_ONE,
        onDelete: OnDeleteAction.SET_NULL,
        joinColumnName: 'personId'
      }
    },
    {
      universalIdentifier: EVENT_ROLE_COMPANY_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.RELATION,
      name: 'company',
      label: 'Azienda',
      icon: 'IconBuildingSkyscraper',
      relationTargetObjectMetadataUniversalIdentifier: STANDARD_OBJECT.company.universalIdentifier,
      relationTargetFieldMetadataUniversalIdentifier:
        COMPANY_EVENT_ROLES_FIELD_UNIVERSAL_IDENTIFIER,
      universalSettings: {
        relationType: RelationType.MANY_TO_ONE,
        onDelete: OnDeleteAction.SET_NULL,
        joinColumnName: 'companyId'
      }
    }
  ]
});
