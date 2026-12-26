import { EVENT_SESSIONS_VIEW_UNIVERSAL_IDENTIFIER } from 'src/constants/event-project';
import {
  EVENT_SESSION_ENDS_AT_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_SESSION_EVENT_PROJECT_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_SESSION_EXPECTED_PEOPLE_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_SESSION_LAYOUT_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_SESSION_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_SESSION_SPACE_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_SESSION_STARTS_AT_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_SESSION_UNIVERSAL_IDENTIFIER,
  EVENT_SESSION_VENUE_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/event-session';
import { defineView } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: EVENT_SESSIONS_VIEW_UNIVERSAL_IDENTIFIER,
  name: 'Sessioni',
  objectUniversalIdentifier: EVENT_SESSION_UNIVERSAL_IDENTIFIER,
  type: 'TABLE_WIDGET',
  icon: 'IconClock',
  position: 0,
  fields: [
    {
      universalIdentifier: 'cb6c1992-bc7d-40c2-a2ad-9be9523428ad',
      fieldMetadataUniversalIdentifier: EVENT_SESSION_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 220
    },
    {
      universalIdentifier: 'f68a777a-169a-4d7a-a9b5-dcbcaf6fa03d',
      fieldMetadataUniversalIdentifier: EVENT_SESSION_STARTS_AT_FIELD_UNIVERSAL_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: 'a64e33e8-13dd-4632-886f-0d2a5a119be0',
      fieldMetadataUniversalIdentifier: EVENT_SESSION_ENDS_AT_FIELD_UNIVERSAL_IDENTIFIER,
      position: 2,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: 'b95846df-a5ad-42f4-99a2-2398b68c004a',
      fieldMetadataUniversalIdentifier: EVENT_SESSION_VENUE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 3,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: '3f29789f-423f-443a-a498-fd3eb284678e',
      fieldMetadataUniversalIdentifier: EVENT_SESSION_SPACE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 4,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: '460de458-4cad-4188-99e8-79869cf975b9',
      fieldMetadataUniversalIdentifier: EVENT_SESSION_LAYOUT_FIELD_UNIVERSAL_IDENTIFIER,
      position: 5,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: 'e849c3a3-538b-47c3-b069-eeede14db831',
      fieldMetadataUniversalIdentifier: EVENT_SESSION_EXPECTED_PEOPLE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 6,
      isVisible: true,
      size: 150
    }
  ],
  filters: [
    {
      universalIdentifier: '5626a6e9-28ac-4460-b23e-f23f382f063b',
      fieldMetadataUniversalIdentifier: EVENT_SESSION_EVENT_PROJECT_FIELD_UNIVERSAL_IDENTIFIER,
      operand: 'IS',
      value: { selectedRecordIds: [], isCurrentRecordSelected: true }
    }
  ],
  sorts: [
    {
      universalIdentifier: 'cda4a1e7-e6fe-4bb0-a4f6-d8d0f3490edc',
      fieldMetadataUniversalIdentifier: EVENT_SESSION_STARTS_AT_FIELD_UNIVERSAL_IDENTIFIER,
      direction: 'ASC'
    }
  ]
});
