import {
  VENUE_SEARCH_UNIVERSAL_IDENTIFIER,
  VENUE_SEARCH_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_SEARCH_NOTE_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_SEARCH_PEOPLE_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_SEARCH_REQUEST_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_SEARCH_STARTED_AT_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_SEARCH_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_SEARCH_ZONE_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_SEARCH_FIELDS_VIEW_UNIVERSAL_IDENTIFIER
} from 'src/constants/venue-search';
import { defineView } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: VENUE_SEARCH_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
  name: 'Ricerca sedi: campi',
  objectUniversalIdentifier: VENUE_SEARCH_UNIVERSAL_IDENTIFIER,
  type: 'FIELDS_WIDGET',
  icon: 'IconListDetails',
  position: 0,
  fields: [
    {
      universalIdentifier: '3e51aaa8-74bc-4f8b-b472-26b852dc8623',
      fieldMetadataUniversalIdentifier: VENUE_SEARCH_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 240
    },
    {
      universalIdentifier: '7ffb139b-888d-4b70-8d52-f958ced31b8e',
      fieldMetadataUniversalIdentifier: VENUE_SEARCH_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '02571256-538e-4916-a67f-a4a4fda4716f',
      fieldMetadataUniversalIdentifier: VENUE_SEARCH_ZONE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 2,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '6317259d-62c0-4db0-bfe1-87e5c538dddd',
      fieldMetadataUniversalIdentifier: VENUE_SEARCH_REQUEST_FIELD_UNIVERSAL_IDENTIFIER,
      position: 3,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'c9553636-f2b1-4bd1-80d9-45e6fab91915',
      fieldMetadataUniversalIdentifier: VENUE_SEARCH_PEOPLE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 4,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '144c86b9-1aaf-4b10-9c44-09c05a2dbb2d',
      fieldMetadataUniversalIdentifier: VENUE_SEARCH_STARTED_AT_FIELD_UNIVERSAL_IDENTIFIER,
      position: 5,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '5eb94cf3-2b74-4070-9e53-7e9c622e67d3',
      fieldMetadataUniversalIdentifier: VENUE_SEARCH_NOTE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 6,
      isVisible: true,
      size: 160
    }
  ]
});
