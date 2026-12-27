import { PERSON_MANAGED_VENUES_FIELD_UNIVERSAL_IDENTIFIER } from 'src/constants/person';
import {
  VENUE_MANAGER_PERSON_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_UNIVERSAL_IDENTIFIER
} from 'src/constants/venue';
import {
  defineField,
  FieldType,
  OnDeleteAction,
  RelationType,
  STANDARD_OBJECT
} from 'twenty-sdk/define';

export default defineField({
  objectUniversalIdentifier: VENUE_UNIVERSAL_IDENTIFIER,
  universalIdentifier: VENUE_MANAGER_PERSON_FIELD_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'managerPerson',
  label: 'Persona di riferimento',
  description: 'Il referente, o il proprietario privato',
  icon: 'IconUser',
  relationTargetObjectMetadataUniversalIdentifier: STANDARD_OBJECT.person.universalIdentifier,
  relationTargetFieldMetadataUniversalIdentifier: PERSON_MANAGED_VENUES_FIELD_UNIVERSAL_IDENTIFIER,
  universalSettings: {
    relationType: RelationType.MANY_TO_ONE,
    onDelete: OnDeleteAction.SET_NULL,
    joinColumnName: 'managerPersonId'
  }
});
