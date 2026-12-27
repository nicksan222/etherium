import {
  EVENT_REQUEST_EVENT_PROJECT_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_PROPOSED_PRICE_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_RATING_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_REPLY_BY_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_SUPPLIER_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_VENUE_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/event-request';
import { defineView } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: '130b1fcf-00f5-4b5c-be6b-cf981cc93088',
  name: 'Richieste',
  objectUniversalIdentifier: EVENT_REQUEST_UNIVERSAL_IDENTIFIER,
  type: 'TABLE',
  icon: 'IconMessageQuestion',
  position: 0,
  fields: [
    {
      universalIdentifier: 'c0dbd7b3-b2a2-4507-b712-0fd5bfe65479',
      fieldMetadataUniversalIdentifier: EVENT_REQUEST_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 240
    },
    {
      universalIdentifier: '994ca8f8-1be5-4a38-92b0-ecd30a3be411',
      fieldMetadataUniversalIdentifier: EVENT_REQUEST_EVENT_PROJECT_FIELD_UNIVERSAL_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '3c54b0f7-560b-4b98-a540-a9d0f669550b',
      fieldMetadataUniversalIdentifier: EVENT_REQUEST_VENUE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 2,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '4b074584-3518-4aa6-b219-45a32803c431',
      fieldMetadataUniversalIdentifier: EVENT_REQUEST_SUPPLIER_FIELD_UNIVERSAL_IDENTIFIER,
      position: 3,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '924ac030-69b3-4a71-9b04-ba3ee4adf10d',
      fieldMetadataUniversalIdentifier: EVENT_REQUEST_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
      position: 4,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'bd8a981a-52c7-4b19-82fa-9fc3adccfebf',
      fieldMetadataUniversalIdentifier: EVENT_REQUEST_REPLY_BY_FIELD_UNIVERSAL_IDENTIFIER,
      position: 5,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'eb36ec5e-78c9-4e3c-ba1c-aad831e64576',
      fieldMetadataUniversalIdentifier: EVENT_REQUEST_PROPOSED_PRICE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 6,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '498a614a-ef25-4aac-8b4b-cf543e198490',
      fieldMetadataUniversalIdentifier: EVENT_REQUEST_RATING_FIELD_UNIVERSAL_IDENTIFIER,
      position: 7,
      isVisible: true,
      size: 160
    }
  ],
  sorts: [
    {
      universalIdentifier: '0672bcc7-6bdf-4e43-a168-e46d1150920b',
      fieldMetadataUniversalIdentifier: EVENT_REQUEST_REPLY_BY_FIELD_UNIVERSAL_IDENTIFIER,
      direction: 'ASC'
    }
  ]
});
