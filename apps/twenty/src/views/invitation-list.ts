import {
  INVITATION_LIST_VIEW_UNIVERSAL_IDENTIFIER,
  PERSON_INVITATION_REQUESTED_AT_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/person';
import { defineView, STANDARD_OBJECT } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: INVITATION_LIST_VIEW_UNIVERSAL_IDENTIFIER,
  name: 'Iscritti dal sito',
  objectUniversalIdentifier: STANDARD_OBJECT.person.universalIdentifier,
  type: 'TABLE',
  icon: 'IconMailHeart',
  position: 10,
  fields: [
    {
      universalIdentifier: 'fd40995b-4dbc-4db0-8b09-96f77cdbd1fc',
      fieldMetadataUniversalIdentifier: STANDARD_OBJECT.person.fields.name.universalIdentifier,
      position: 0,
      isVisible: true,
      size: 200
    },
    {
      universalIdentifier: 'ecdcf9da-3813-483b-bd50-f94f6f1af983',
      fieldMetadataUniversalIdentifier: STANDARD_OBJECT.person.fields.emails.universalIdentifier,
      position: 1,
      isVisible: true,
      size: 260
    },
    {
      universalIdentifier: '581e16f0-a83a-4345-9872-67f8448aab80',
      fieldMetadataUniversalIdentifier: PERSON_INVITATION_REQUESTED_AT_FIELD_UNIVERSAL_IDENTIFIER,
      position: 2,
      isVisible: true,
      size: 180
    }
  ],
  filters: [
    {
      universalIdentifier: '8857b25a-df49-4925-bc3f-72df97f31988',
      fieldMetadataUniversalIdentifier: PERSON_INVITATION_REQUESTED_AT_FIELD_UNIVERSAL_IDENTIFIER,
      operand: 'IS_NOT_EMPTY',
      value: ''
    }
  ],
  sorts: [
    {
      universalIdentifier: 'a12c93b7-319a-4190-bb2a-576a5cf842d8',
      fieldMetadataUniversalIdentifier: PERSON_INVITATION_REQUESTED_AT_FIELD_UNIVERSAL_IDENTIFIER,
      direction: 'DESC'
    }
  ]
});
