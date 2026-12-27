import {
  VENUE_SEARCH_UNIVERSAL_IDENTIFIER,
  VENUE_SEARCH_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_SEARCH_NOTE_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_SEARCH_PEOPLE_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_SEARCH_REQUEST_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_SEARCH_STARTED_AT_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_SEARCH_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_SEARCH_ZONE_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/venue-search';
import { defineView } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: '276907c0-968a-4725-b2e9-6706883b58d0',
  name: 'Ricerche sedi',
  objectUniversalIdentifier: VENUE_SEARCH_UNIVERSAL_IDENTIFIER,
  type: 'TABLE',
  icon: 'IconWorldSearch',
  position: 0,
  fields: [
    {
      universalIdentifier: 'cd5d668b-5e42-48cb-8e65-2417808d8e42',
      fieldMetadataUniversalIdentifier: VENUE_SEARCH_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 240
    },
    {
      universalIdentifier: 'e37a1d06-23df-4f18-9f73-8afb619955b2',
      fieldMetadataUniversalIdentifier: VENUE_SEARCH_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '2991984a-db23-471b-ac50-9ad9d27c5634',
      fieldMetadataUniversalIdentifier: VENUE_SEARCH_ZONE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 2,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '3c064eac-85dd-4cae-af27-a561231ec492',
      fieldMetadataUniversalIdentifier: VENUE_SEARCH_REQUEST_FIELD_UNIVERSAL_IDENTIFIER,
      position: 3,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '73babcca-46b2-4897-939b-557e56f5ec8b',
      fieldMetadataUniversalIdentifier: VENUE_SEARCH_PEOPLE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 4,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'e9f3fd01-71ff-4c92-8bd1-a0fca89749fe',
      fieldMetadataUniversalIdentifier: VENUE_SEARCH_STARTED_AT_FIELD_UNIVERSAL_IDENTIFIER,
      position: 5,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '48d63765-c1e4-4daf-90e3-7195bee8f2b5',
      fieldMetadataUniversalIdentifier: VENUE_SEARCH_NOTE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 6,
      isVisible: true,
      size: 160
    }
  ],
  sorts: [
    {
      universalIdentifier: 'c6a5aeb0-ef5c-4982-9bc6-a605d3cfe6e8',
      fieldMetadataUniversalIdentifier: VENUE_SEARCH_STARTED_AT_FIELD_UNIVERSAL_IDENTIFIER,
      direction: 'DESC'
    }
  ]
});
