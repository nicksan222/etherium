import {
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
  universalIdentifier: '542a4a7e-75d7-44a7-97c5-c3d613dcbdc9',
  name: 'Capienze',
  objectUniversalIdentifier: SPACE_CAPACITY_UNIVERSAL_IDENTIFIER,
  type: 'TABLE',
  icon: 'IconListDetails',
  position: 0,
  fields: [
    {
      universalIdentifier: '28a61daa-775c-4f59-af8c-947b09579c06',
      fieldMetadataUniversalIdentifier: SPACE_CAPACITY_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 240
    },
    {
      universalIdentifier: 'a370543a-7605-461f-aee5-0c9ba974a7ef',
      fieldMetadataUniversalIdentifier: SPACE_CAPACITY_SPACE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'e73a8916-22b1-4314-ac43-467cf28f9ded',
      fieldMetadataUniversalIdentifier: SPACE_CAPACITY_LAYOUT_FIELD_UNIVERSAL_IDENTIFIER,
      position: 2,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'c054fdc1-4b3d-477a-93e4-4a9834b0c3f3',
      fieldMetadataUniversalIdentifier: SPACE_CAPACITY_MAX_PEOPLE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 3,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '08a0fb02-b745-4765-8766-d84566cc12ea',
      fieldMetadataUniversalIdentifier: SPACE_CAPACITY_SOURCE_URL_FIELD_UNIVERSAL_IDENTIFIER,
      position: 4,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'd20fe81b-6644-4de0-aa06-1e074454e8c4',
      fieldMetadataUniversalIdentifier: SPACE_CAPACITY_VERIFIED_AT_FIELD_UNIVERSAL_IDENTIFIER,
      position: 5,
      isVisible: true,
      size: 160
    }
  ]
});
