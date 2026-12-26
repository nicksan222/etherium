import {
  EVENT_PROJECT_EVENT_DATE_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_PROJECT_EVENT_TYPE_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_PROJECT_EXPECTED_GUESTS_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_PROJECT_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_PROJECT_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_PROJECT_UNIVERSAL_IDENTIFIER
} from 'src/constants/event-project';
import { defineView } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: '2f8e5512-fb04-4792-99c3-28b664c4f1ce',
  name: 'Eventi',
  objectUniversalIdentifier: EVENT_PROJECT_UNIVERSAL_IDENTIFIER,
  type: 'TABLE',
  icon: 'IconCalendarEvent',
  position: 0,
  fields: [
    {
      universalIdentifier: '8932ec1e-37bf-476c-a92d-6545dc9baed9',
      fieldMetadataUniversalIdentifier: EVENT_PROJECT_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 240
    },
    {
      universalIdentifier: '1faac1af-2a00-40fe-a5ed-0125d537a8a0',
      fieldMetadataUniversalIdentifier: EVENT_PROJECT_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '1c4f428b-8d13-4839-b476-29781198e78f',
      fieldMetadataUniversalIdentifier: EVENT_PROJECT_EVENT_DATE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 2,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '48b10914-d0d9-4ee5-84e6-d7a047d09bff',
      fieldMetadataUniversalIdentifier: EVENT_PROJECT_EVENT_TYPE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 3,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '8d938648-9674-414d-b129-5d821b601fda',
      fieldMetadataUniversalIdentifier: EVENT_PROJECT_EXPECTED_GUESTS_FIELD_UNIVERSAL_IDENTIFIER,
      position: 4,
      isVisible: true,
      size: 160
    }
  ]
});
