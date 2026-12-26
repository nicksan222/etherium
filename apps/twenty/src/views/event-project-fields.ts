import {
  EVENT_PROJECT_EVENT_DATE_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_PROJECT_EVENT_TYPE_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_PROJECT_EXPECTED_GUESTS_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_PROJECT_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
  EVENT_PROJECT_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_PROJECT_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_PROJECT_UNIVERSAL_IDENTIFIER
} from 'src/constants/event-project';
import { defineView } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: EVENT_PROJECT_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
  name: 'Evento: campi',
  objectUniversalIdentifier: EVENT_PROJECT_UNIVERSAL_IDENTIFIER,
  type: 'FIELDS_WIDGET',
  icon: 'IconListDetails',
  position: 0,
  fields: [
    {
      universalIdentifier: 'af55ed91-1cb2-4b6d-9c0a-87a6166a013b',
      fieldMetadataUniversalIdentifier: EVENT_PROJECT_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 240
    },
    {
      universalIdentifier: 'a4190a95-df55-4be4-9063-0935852aa456',
      fieldMetadataUniversalIdentifier: EVENT_PROJECT_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'a3bca9ed-b103-4b0c-a9a5-8f5a2f945570',
      fieldMetadataUniversalIdentifier: EVENT_PROJECT_EVENT_DATE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 2,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'e5ecb422-f705-4942-9d73-ca56c52629b8',
      fieldMetadataUniversalIdentifier: EVENT_PROJECT_EXPECTED_GUESTS_FIELD_UNIVERSAL_IDENTIFIER,
      position: 3,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '01eebe10-06dd-4dcc-9b47-0f3d542e0347',
      fieldMetadataUniversalIdentifier: EVENT_PROJECT_EVENT_TYPE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 4,
      isVisible: true,
      size: 160
    }
  ]
});
