import {
  APPROVAL_AMOUNT_FIELD_UNIVERSAL_IDENTIFIER,
  APPROVAL_APPROVED_AT_FIELD_UNIVERSAL_IDENTIFIER,
  APPROVAL_EXPIRES_AT_FIELD_UNIVERSAL_IDENTIFIER,
  APPROVAL_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
  APPROVAL_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  APPROVAL_RECIPIENT_FIELD_UNIVERSAL_IDENTIFIER,
  APPROVAL_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
  APPROVAL_SUBJECT_TYPE_FIELD_UNIVERSAL_IDENTIFIER,
  APPROVAL_UNIVERSAL_IDENTIFIER,
  APPROVAL_USED_AT_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/approval';
import { defineView } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: APPROVAL_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
  name: 'Approvazione: campi',
  objectUniversalIdentifier: APPROVAL_UNIVERSAL_IDENTIFIER,
  type: 'FIELDS_WIDGET',
  icon: 'IconListDetails',
  position: 0,
  fields: [
    {
      universalIdentifier: '924aedd5-b394-4379-b6c7-5fa63b55a02c',
      fieldMetadataUniversalIdentifier: APPROVAL_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 240
    },
    {
      universalIdentifier: '2dce110c-16d5-47e0-834a-382b408f6162',
      fieldMetadataUniversalIdentifier: APPROVAL_SUBJECT_TYPE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'eb1cc8ac-225f-4ee4-8ad1-a3b46eecffd2',
      fieldMetadataUniversalIdentifier: APPROVAL_AMOUNT_FIELD_UNIVERSAL_IDENTIFIER,
      position: 2,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'ae3a846f-9f13-40a1-8176-312a82877339',
      fieldMetadataUniversalIdentifier: APPROVAL_RECIPIENT_FIELD_UNIVERSAL_IDENTIFIER,
      position: 3,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'a2bcda2d-ea59-4a38-bb2b-a3928df2f49f',
      fieldMetadataUniversalIdentifier: APPROVAL_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
      position: 4,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '5793a372-bab0-4bb7-ae1b-71a8c93ada9f',
      fieldMetadataUniversalIdentifier: APPROVAL_EXPIRES_AT_FIELD_UNIVERSAL_IDENTIFIER,
      position: 5,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '444edd5b-a9d6-413d-8b94-f48ce266279b',
      fieldMetadataUniversalIdentifier: APPROVAL_APPROVED_AT_FIELD_UNIVERSAL_IDENTIFIER,
      position: 6,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'f46a7fef-e9d9-4700-b1c9-837869211604',
      fieldMetadataUniversalIdentifier: APPROVAL_USED_AT_FIELD_UNIVERSAL_IDENTIFIER,
      position: 7,
      isVisible: true,
      size: 160
    }
  ]
});
