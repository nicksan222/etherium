import {
  EVENT_REQUEST_EVENT_PROJECT_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_HOST_VENUE_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_PROPOSED_PRICE_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_RATING_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_STARTS_ON_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_SUPPLIER_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_TO_IMPROVE_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_UNIVERSAL_IDENTIFIER
} from 'src/constants/event-request';
import { SUPPLIER_EVENT_REQUESTS_VIEW_UNIVERSAL_IDENTIFIER } from 'src/constants/supplier';
import { defineView } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: SUPPLIER_EVENT_REQUESTS_VIEW_UNIVERSAL_IDENTIFIER,
  name: 'Richieste',
  objectUniversalIdentifier: EVENT_REQUEST_UNIVERSAL_IDENTIFIER,
  type: 'TABLE_WIDGET',
  icon: 'IconMessageQuestion',
  position: 0,
  fields: [
    {
      universalIdentifier: '3e61f80c-9997-488e-ab12-4c856370cd64',
      fieldMetadataUniversalIdentifier: EVENT_REQUEST_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 220
    },
    {
      universalIdentifier: 'a5b33567-9387-4740-91bd-52cabf925859',
      fieldMetadataUniversalIdentifier: EVENT_REQUEST_EVENT_PROJECT_FIELD_UNIVERSAL_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: 'cadae6bb-c431-412a-89e0-062bc715a86d',
      fieldMetadataUniversalIdentifier: EVENT_REQUEST_HOST_VENUE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 2,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: '5a6ee7fe-bb5a-4523-87c6-6989863a2474',
      fieldMetadataUniversalIdentifier: EVENT_REQUEST_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
      position: 3,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: 'b0aaa1bf-d01b-44d2-9e0b-741925c5ce9d',
      fieldMetadataUniversalIdentifier: EVENT_REQUEST_STARTS_ON_FIELD_UNIVERSAL_IDENTIFIER,
      position: 4,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: 'ccf4bf69-83c0-4ff3-a4b3-197477706b57',
      fieldMetadataUniversalIdentifier: EVENT_REQUEST_PROPOSED_PRICE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 5,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: '09e3d64b-eaf6-472f-bddb-5e2cdc5e83a0',
      fieldMetadataUniversalIdentifier: EVENT_REQUEST_RATING_FIELD_UNIVERSAL_IDENTIFIER,
      position: 6,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: '26daab35-75b1-4da6-b07d-d965b0bd1eea',
      fieldMetadataUniversalIdentifier: EVENT_REQUEST_TO_IMPROVE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 7,
      isVisible: true,
      size: 150
    }
  ],
  filters: [
    {
      universalIdentifier: 'fc92c991-7421-4adb-a8a5-2d4e0179a5f5',
      fieldMetadataUniversalIdentifier: EVENT_REQUEST_SUPPLIER_FIELD_UNIVERSAL_IDENTIFIER,
      operand: 'IS',
      value: { selectedRecordIds: [], isCurrentRecordSelected: true }
    }
  ],
  sorts: [
    {
      universalIdentifier: '35bd7160-d801-46cf-9965-f9b4ed435c2e',
      fieldMetadataUniversalIdentifier: EVENT_REQUEST_STARTS_ON_FIELD_UNIVERSAL_IDENTIFIER,
      direction: 'DESC'
    }
  ]
});
