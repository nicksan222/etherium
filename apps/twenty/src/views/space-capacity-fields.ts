import {
  SPACE_CAPACITY_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
  SPACE_CAPACITY_LAYOUT_FIELD_UNIVERSAL_IDENTIFIER,
  SPACE_CAPACITY_MAX_PEOPLE_FIELD_UNIVERSAL_IDENTIFIER,
  SPACE_CAPACITY_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  SPACE_CAPACITY_SOURCE_URL_FIELD_UNIVERSAL_IDENTIFIER,
  SPACE_CAPACITY_SPACE_FIELD_UNIVERSAL_IDENTIFIER,
  SPACE_CAPACITY_UNIVERSAL_IDENTIFIER,
  SPACE_CAPACITY_VERIFIED_AT_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/space-capacity';
import { defineView } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: SPACE_CAPACITY_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
  name: 'Capienza: campi',
  objectUniversalIdentifier: SPACE_CAPACITY_UNIVERSAL_IDENTIFIER,
  type: 'FIELDS_WIDGET',
  icon: 'IconListDetails',
  position: 0,
  fields: [
    {
      universalIdentifier: 'f33099d8-d724-42e7-b0f8-59a3e4082dec',
      fieldMetadataUniversalIdentifier: SPACE_CAPACITY_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 240
    },
    {
      universalIdentifier: '03d599a1-a5c3-4e9b-80cf-52197008e471',
      fieldMetadataUniversalIdentifier: SPACE_CAPACITY_SPACE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '1d3240f8-446c-45a3-b75d-4568963c6321',
      fieldMetadataUniversalIdentifier: SPACE_CAPACITY_LAYOUT_FIELD_UNIVERSAL_IDENTIFIER,
      position: 2,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '8425f97f-70d4-4702-a165-b6e4d4960a9b',
      fieldMetadataUniversalIdentifier: SPACE_CAPACITY_MAX_PEOPLE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 3,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'ddc2e770-f956-4cb8-a777-f4a7e79c688c',
      fieldMetadataUniversalIdentifier: SPACE_CAPACITY_SOURCE_URL_FIELD_UNIVERSAL_IDENTIFIER,
      position: 4,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'ae873e97-e368-4caa-a4ed-18c324b671ea',
      fieldMetadataUniversalIdentifier: SPACE_CAPACITY_VERIFIED_AT_FIELD_UNIVERSAL_IDENTIFIER,
      position: 5,
      isVisible: true,
      size: 160
    }
  ]
});
