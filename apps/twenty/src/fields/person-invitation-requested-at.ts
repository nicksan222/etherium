import { PERSON_INVITATION_REQUESTED_AT_FIELD_UNIVERSAL_IDENTIFIER } from 'src/constants/person';
import { defineField, FieldType, STANDARD_OBJECT } from 'twenty-sdk/define';

export default defineField({
  objectUniversalIdentifier: STANDARD_OBJECT.person.universalIdentifier,
  universalIdentifier: PERSON_INVITATION_REQUESTED_AT_FIELD_UNIVERSAL_IDENTIFIER,
  type: FieldType.DATE_TIME,
  name: 'invitationRequestedAt',
  label: 'Invito chiesto il',
  description: 'Quando ha lasciato la sua email sul sito. Svuotalo se non vuole più inviti',
  icon: 'IconMailHeart'
});
