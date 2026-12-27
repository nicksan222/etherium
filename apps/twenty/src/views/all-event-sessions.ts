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
  universalIdentifier: '98d3a218-db78-46dd-ac0d-38acc5581c1a',
  name: 'Sessioni',
  objectUniversalIdentifier: EVENT_SESSION_UNIVERSAL_IDENTIFIER,
  type: 'TABLE',
  icon: 'IconListDetails',
  position: 0,
  fields: [
    {
      universalIdentifier: '61264ddd-0e74-4c16-a66f-af89bcec89c6',
      fieldMetadataUniversalIdentifier: EVENT_SESSION_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 240
    },
    {
      universalIdentifier: 'ea9a0e09-1bca-437e-a720-731a524e789c',
      fieldMetadataUniversalIdentifier: EVENT_SESSION_EVENT_PROJECT_FIELD_UNIVERSAL_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '85825b76-0157-4537-bda1-f1b73966b971',
      fieldMetadataUniversalIdentifier: EVENT_SESSION_STARTS_AT_FIELD_UNIVERSAL_IDENTIFIER,
      position: 2,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '808b9795-9505-4f4e-bcb6-3ca0905a0ddc',
      fieldMetadataUniversalIdentifier: EVENT_SESSION_ENDS_AT_FIELD_UNIVERSAL_IDENTIFIER,
      position: 3,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'ae7c1660-fe5f-4720-aa72-d8606cf49d32',
      fieldMetadataUniversalIdentifier: EVENT_SESSION_VENUE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 4,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'e56ca03b-984f-42be-ae92-47d5d0d800c8',
      fieldMetadataUniversalIdentifier: EVENT_SESSION_SPACE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 5,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'd4841b9f-bc9b-4d6b-a4d8-b17e90e6064e',
      fieldMetadataUniversalIdentifier: EVENT_SESSION_LAYOUT_FIELD_UNIVERSAL_IDENTIFIER,
      position: 6,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '7b781ab9-d70f-4ef8-9856-b1f3392d8088',
      fieldMetadataUniversalIdentifier: EVENT_SESSION_EXPECTED_PEOPLE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 7,
      isVisible: true,
      size: 160
    }
  ]
});
