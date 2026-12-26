import {
  VENUE_SPACE_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
  VENUE_SPACE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_SPACE_UNIVERSAL_IDENTIFIER,
  VENUE_SPACE_VENUE_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/venue-space';
import { defineView } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: VENUE_SPACE_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
  name: 'Spazio: campi',
  objectUniversalIdentifier: VENUE_SPACE_UNIVERSAL_IDENTIFIER,
  type: 'FIELDS_WIDGET',
  icon: 'IconListDetails',
  position: 0,
  fields: [
    {
      universalIdentifier: '69880124-2589-4e17-9bf0-b4edaacadfe9',
      fieldMetadataUniversalIdentifier: VENUE_SPACE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 240
    },
    {
      universalIdentifier: 'ac9cbb11-e194-40c1-8930-ae0e86a6d06c',
      fieldMetadataUniversalIdentifier: VENUE_SPACE_VENUE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 160
    }
  ]
});
