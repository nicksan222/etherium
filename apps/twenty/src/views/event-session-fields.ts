import {
  EVENT_SESSION_ENDS_AT_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_SESSION_EVENT_PROJECT_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_SESSION_EXPECTED_PEOPLE_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_SESSION_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
  EVENT_SESSION_LAYOUT_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_SESSION_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_SESSION_SPACE_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_SESSION_STARTS_AT_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_SESSION_UNIVERSAL_IDENTIFIER,
  EVENT_SESSION_VENUE_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/event-session';
import { defineView } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: EVENT_SESSION_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
  name: 'Sessione: campi',
  objectUniversalIdentifier: EVENT_SESSION_UNIVERSAL_IDENTIFIER,
  type: 'FIELDS_WIDGET',
  icon: 'IconListDetails',
  position: 0,
  fields: [
    {
      universalIdentifier: '3a8ac006-2b48-4118-93c0-588fbcef63d3',
      fieldMetadataUniversalIdentifier: EVENT_SESSION_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 240
    },
    {
      universalIdentifier: 'e0fa17bf-f9b4-4189-86df-6264d5b7678b',
      fieldMetadataUniversalIdentifier: EVENT_SESSION_EVENT_PROJECT_FIELD_UNIVERSAL_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'd6c33e1d-d54b-4fae-b862-c066b5684023',
      fieldMetadataUniversalIdentifier: EVENT_SESSION_STARTS_AT_FIELD_UNIVERSAL_IDENTIFIER,
      position: 2,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'a9c378ba-39fa-4ac2-94b2-ec4091a6a5bd',
      fieldMetadataUniversalIdentifier: EVENT_SESSION_ENDS_AT_FIELD_UNIVERSAL_IDENTIFIER,
      position: 3,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'eb922153-c2fa-48dd-bacb-a2f1d08cb9d8',
      fieldMetadataUniversalIdentifier: EVENT_SESSION_VENUE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 4,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '493f8eee-a05a-4941-a604-2b20b38af6fc',
      fieldMetadataUniversalIdentifier: EVENT_SESSION_SPACE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 5,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'fc136d99-f643-4b65-87f1-9888f9c17d56',
      fieldMetadataUniversalIdentifier: EVENT_SESSION_LAYOUT_FIELD_UNIVERSAL_IDENTIFIER,
      position: 6,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'e1be4fdf-1453-4a85-ba6c-2a94348b3164',
      fieldMetadataUniversalIdentifier: EVENT_SESSION_EXPECTED_PEOPLE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 7,
      isVisible: true,
      size: 160
    }
  ]
});
