import { VENUE_SPACES_VIEW_UNIVERSAL_IDENTIFIER } from 'src/constants/venue';
import {
  VENUE_SPACE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_SPACE_UNIVERSAL_IDENTIFIER,
  VENUE_SPACE_VENUE_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/venue-space';
import { defineView } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: VENUE_SPACES_VIEW_UNIVERSAL_IDENTIFIER,
  name: 'Spazi',
  objectUniversalIdentifier: VENUE_SPACE_UNIVERSAL_IDENTIFIER,
  type: 'TABLE_WIDGET',
  icon: 'IconDoor',
  position: 0,
  fields: [
    {
      universalIdentifier: '284e2523-2505-438f-b2c0-ddffd87f4a41',
      fieldMetadataUniversalIdentifier: VENUE_SPACE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 220
    }
  ],
  filters: [
    {
      universalIdentifier: 'd1b49afd-3df4-431a-8f4b-b4b81ed24a8e',
      fieldMetadataUniversalIdentifier: VENUE_SPACE_VENUE_FIELD_UNIVERSAL_IDENTIFIER,
      operand: 'IS',
      value: { selectedRecordIds: [], isCurrentRecordSelected: true }
    }
  ],
  sorts: [
    {
      universalIdentifier: 'd41b65a4-19d7-402c-8d6c-b970b61ad280',
      fieldMetadataUniversalIdentifier: VENUE_SPACE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      direction: 'ASC'
    }
  ]
});
