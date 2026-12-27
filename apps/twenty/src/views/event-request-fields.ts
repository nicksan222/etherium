import {
  EVENT_REQUEST_ENDS_ON_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_EVENT_PROJECT_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_HOST_VENUE_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_PROPOSED_PRICE_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_RATING_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_REFUSAL_REASON_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_REPLY_BY_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_STARTS_ON_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_SUPPLIER_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_TO_IMPROVE_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_VENUE_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_WENT_WELL_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/event-request';
import { defineView } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: EVENT_REQUEST_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
  name: 'Richiesta: campi',
  objectUniversalIdentifier: EVENT_REQUEST_UNIVERSAL_IDENTIFIER,
  type: 'FIELDS_WIDGET',
  icon: 'IconListDetails',
  position: 0,
  fields: [
    {
      universalIdentifier: '150f2242-f0ee-4180-a3b3-e1737aa1e64c',
      fieldMetadataUniversalIdentifier: EVENT_REQUEST_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 240
    },
    {
      universalIdentifier: 'f10f21d0-ea14-4ec1-9388-e2ae8082e5e0',
      fieldMetadataUniversalIdentifier: EVENT_REQUEST_EVENT_PROJECT_FIELD_UNIVERSAL_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '96eb41fa-6ee4-4eac-b255-7a9a7e62cfe4',
      fieldMetadataUniversalIdentifier: EVENT_REQUEST_VENUE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 2,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'af166433-f964-4c1c-94b0-a270a113d61a',
      fieldMetadataUniversalIdentifier: EVENT_REQUEST_SUPPLIER_FIELD_UNIVERSAL_IDENTIFIER,
      position: 3,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '87b2033c-8e93-4923-a597-2c8bf612d372',
      fieldMetadataUniversalIdentifier: EVENT_REQUEST_HOST_VENUE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 4,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '30ccd5e4-0e82-46a6-a1c1-7376f126b30b',
      fieldMetadataUniversalIdentifier: EVENT_REQUEST_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
      position: 5,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '76e6a1c0-8265-42fe-b7ed-0402c9bf68e6',
      fieldMetadataUniversalIdentifier: EVENT_REQUEST_STARTS_ON_FIELD_UNIVERSAL_IDENTIFIER,
      position: 6,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '00fb58ca-2046-410a-87ec-8c2a685643bf',
      fieldMetadataUniversalIdentifier: EVENT_REQUEST_ENDS_ON_FIELD_UNIVERSAL_IDENTIFIER,
      position: 7,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '2dec7ffc-fa6a-49e5-9dce-93b4cfa05766',
      fieldMetadataUniversalIdentifier: EVENT_REQUEST_REPLY_BY_FIELD_UNIVERSAL_IDENTIFIER,
      position: 8,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '492839f4-d718-404b-afad-cc432dbea48b',
      fieldMetadataUniversalIdentifier: EVENT_REQUEST_PROPOSED_PRICE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 9,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '6d9d4e1a-9370-4ef9-b658-d2f8dc1344d9',
      fieldMetadataUniversalIdentifier: EVENT_REQUEST_REFUSAL_REASON_FIELD_UNIVERSAL_IDENTIFIER,
      position: 10,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '00a465b7-7afd-4034-a697-55b90c98125d',
      fieldMetadataUniversalIdentifier: EVENT_REQUEST_RATING_FIELD_UNIVERSAL_IDENTIFIER,
      position: 11,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '4dae5c43-76fd-4c34-ae89-34352d9b8f5a',
      fieldMetadataUniversalIdentifier: EVENT_REQUEST_WENT_WELL_FIELD_UNIVERSAL_IDENTIFIER,
      position: 12,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'abd413aa-a225-4e17-81a1-5de07651eb6e',
      fieldMetadataUniversalIdentifier: EVENT_REQUEST_TO_IMPROVE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 13,
      isVisible: true,
      size: 160
    }
  ]
});
