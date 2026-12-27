import {
  VENUE_SPACE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_SPACE_UNIVERSAL_IDENTIFIER,
  VENUE_SPACE_VENUE_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/venue-space';
import { defineView } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: '87e036c6-ff88-49c1-a38a-da2d56267ed9',
  name: 'Spazi',
  objectUniversalIdentifier: VENUE_SPACE_UNIVERSAL_IDENTIFIER,
  type: 'TABLE',
  icon: 'IconListDetails',
  position: 0,
  fields: [
    {
      universalIdentifier: '97f7d9da-bf8f-4e8e-a6b4-2d265d47f8b0',
      fieldMetadataUniversalIdentifier: VENUE_SPACE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 240
    },
    {
      universalIdentifier: '87a349e4-fa25-4911-91a3-c31f8b559313',
      fieldMetadataUniversalIdentifier: VENUE_SPACE_VENUE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 160
    }
  ]
});
