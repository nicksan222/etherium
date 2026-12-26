import {
  EVENT_ROLE_COMPANY_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_ROLE_EVENT_PROJECT_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_ROLE_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
  EVENT_ROLE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_ROLE_PART_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_ROLE_PERSON_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_ROLE_UNIVERSAL_IDENTIFIER
} from 'src/constants/event-role';
import { defineView } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: EVENT_ROLE_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
  name: 'Ruolo nell’evento: campi',
  objectUniversalIdentifier: EVENT_ROLE_UNIVERSAL_IDENTIFIER,
  type: 'FIELDS_WIDGET',
  icon: 'IconListDetails',
  position: 0,
  fields: [
    {
      universalIdentifier: 'cb6bb0f4-68b1-4e21-9698-39798e17868d',
      fieldMetadataUniversalIdentifier: EVENT_ROLE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 240
    },
    {
      universalIdentifier: 'd937745f-d58b-4f53-8ee3-7047d9645707',
      fieldMetadataUniversalIdentifier: EVENT_ROLE_EVENT_PROJECT_FIELD_UNIVERSAL_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'd7d4fe7d-c6dd-475b-a334-93cb04cbad93',
      fieldMetadataUniversalIdentifier: EVENT_ROLE_PART_FIELD_UNIVERSAL_IDENTIFIER,
      position: 2,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '34d806c0-1413-4d84-b4ca-4e59c51ae0a6',
      fieldMetadataUniversalIdentifier: EVENT_ROLE_PERSON_FIELD_UNIVERSAL_IDENTIFIER,
      position: 3,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'c263f9c5-7afb-4786-815f-40b033fe1407',
      fieldMetadataUniversalIdentifier: EVENT_ROLE_COMPANY_FIELD_UNIVERSAL_IDENTIFIER,
      position: 4,
      isVisible: true,
      size: 160
    }
  ]
});
