import {
  SPACE_CAPACITY_LAYOUT_FIELD_UNIVERSAL_IDENTIFIER,
  SPACE_CAPACITY_MAX_PEOPLE_FIELD_UNIVERSAL_IDENTIFIER,
  SPACE_CAPACITY_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  SPACE_CAPACITY_SOURCE_URL_FIELD_UNIVERSAL_IDENTIFIER,
  SPACE_CAPACITY_SPACE_FIELD_UNIVERSAL_IDENTIFIER,
  SPACE_CAPACITY_UNIVERSAL_IDENTIFIER,
  SPACE_CAPACITY_VERIFIED_AT_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/space-capacity';
import { SPACE_CAPACITIES_VIEW_UNIVERSAL_IDENTIFIER } from 'src/constants/venue-space';
import { defineView } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: SPACE_CAPACITIES_VIEW_UNIVERSAL_IDENTIFIER,
  name: 'Capienze',
  objectUniversalIdentifier: SPACE_CAPACITY_UNIVERSAL_IDENTIFIER,
  type: 'TABLE_WIDGET',
  icon: 'IconUsersGroup',
  position: 0,
  fields: [
    {
      universalIdentifier: 'a2b0b8f4-c5a1-4496-a4a8-ea31a05f52ca',
      fieldMetadataUniversalIdentifier: SPACE_CAPACITY_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 220
    },
    {
      universalIdentifier: 'bdc89c4e-4570-489d-8d33-db4b101de3f1',
      fieldMetadataUniversalIdentifier: SPACE_CAPACITY_LAYOUT_FIELD_UNIVERSAL_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: '0f73246b-6116-49d2-a9e8-3c145edde650',
      fieldMetadataUniversalIdentifier: SPACE_CAPACITY_MAX_PEOPLE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 2,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: '5087d819-cd4a-49eb-9807-70328d2857ea',
      fieldMetadataUniversalIdentifier: SPACE_CAPACITY_SOURCE_URL_FIELD_UNIVERSAL_IDENTIFIER,
      position: 3,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: '39260243-e208-4431-a3fc-89b521c5908a',
      fieldMetadataUniversalIdentifier: SPACE_CAPACITY_VERIFIED_AT_FIELD_UNIVERSAL_IDENTIFIER,
      position: 4,
      isVisible: true,
      size: 150
    }
  ],
  filters: [
    {
      universalIdentifier: '32f4d8ee-a8a3-4ad0-85c5-e29bcb38ffe0',
      fieldMetadataUniversalIdentifier: SPACE_CAPACITY_SPACE_FIELD_UNIVERSAL_IDENTIFIER,
      operand: 'IS',
      value: { selectedRecordIds: [], isCurrentRecordSelected: true }
    }
  ],
  sorts: [
    {
      universalIdentifier: 'fe3fb041-5c0f-49eb-92af-165c3905f263',
      fieldMetadataUniversalIdentifier: SPACE_CAPACITY_LAYOUT_FIELD_UNIVERSAL_IDENTIFIER,
      direction: 'ASC'
    }
  ]
});
