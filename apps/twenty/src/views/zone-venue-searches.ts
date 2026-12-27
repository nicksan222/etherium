import {
  VENUE_SEARCH_UNIVERSAL_IDENTIFIER,
  VENUE_SEARCH_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_SEARCH_PEOPLE_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_SEARCH_REQUEST_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_SEARCH_STARTED_AT_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_SEARCH_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_SEARCH_ZONE_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/venue-search';
import { ZONE_VENUE_SEARCHES_VIEW_UNIVERSAL_IDENTIFIER } from 'src/constants/zone';
import { defineView } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: ZONE_VENUE_SEARCHES_VIEW_UNIVERSAL_IDENTIFIER,
  name: 'Ricerche sedi',
  objectUniversalIdentifier: VENUE_SEARCH_UNIVERSAL_IDENTIFIER,
  type: 'TABLE_WIDGET',
  icon: 'IconWorldSearch',
  position: 0,
  fields: [
    {
      universalIdentifier: 'f710cd6d-8192-4481-89ac-9a4f9325b781',
      fieldMetadataUniversalIdentifier: VENUE_SEARCH_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 240
    },
    {
      universalIdentifier: 'bf2d20d2-1267-41f7-8ddd-d59cb077b6be',
      fieldMetadataUniversalIdentifier: VENUE_SEARCH_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '0897cd08-371a-48ef-86bd-34c642631508',
      fieldMetadataUniversalIdentifier: VENUE_SEARCH_REQUEST_FIELD_UNIVERSAL_IDENTIFIER,
      position: 2,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '4a350bd7-4891-4c0f-a3dc-9b6b0a2a207c',
      fieldMetadataUniversalIdentifier: VENUE_SEARCH_PEOPLE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 3,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '0f819223-458c-4d13-a3e7-894c4f34e2b3',
      fieldMetadataUniversalIdentifier: VENUE_SEARCH_STARTED_AT_FIELD_UNIVERSAL_IDENTIFIER,
      position: 4,
      isVisible: true,
      size: 160
    }
  ],
  filters: [
    {
      universalIdentifier: '916d6ce0-f937-409d-99e1-2efeb37e5280',
      fieldMetadataUniversalIdentifier: VENUE_SEARCH_ZONE_FIELD_UNIVERSAL_IDENTIFIER,
      operand: 'IS',
      value: { selectedRecordIds: [], isCurrentRecordSelected: true }
    }
  ],
  sorts: [
    {
      universalIdentifier: '062ae6ea-b340-4f93-84b0-a02e47df8f3a',
      fieldMetadataUniversalIdentifier: VENUE_SEARCH_STARTED_AT_FIELD_UNIVERSAL_IDENTIFIER,
      direction: 'DESC'
    }
  ]
});
