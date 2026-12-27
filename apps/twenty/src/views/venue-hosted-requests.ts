import {
  EVENT_REQUEST_EVENT_PROJECT_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_HOST_VENUE_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_RATING_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_STARTS_ON_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_SUPPLIER_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_TO_IMPROVE_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_WENT_WELL_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/event-request';
import { VENUE_HOSTED_REQUESTS_VIEW_UNIVERSAL_IDENTIFIER } from 'src/constants/venue';
import { defineView } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: VENUE_HOSTED_REQUESTS_VIEW_UNIVERSAL_IDENTIFIER,
  name: 'Fornitori',
  objectUniversalIdentifier: EVENT_REQUEST_UNIVERSAL_IDENTIFIER,
  type: 'TABLE_WIDGET',
  icon: 'IconTruckDelivery',
  position: 0,
  fields: [
    {
      universalIdentifier: '93fd7560-413c-49cf-95b7-4a7ec63be64e',
      fieldMetadataUniversalIdentifier: EVENT_REQUEST_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 220
    },
    {
      universalIdentifier: '63bd144a-2f22-4cbe-913c-cd685499b45e',
      fieldMetadataUniversalIdentifier: EVENT_REQUEST_SUPPLIER_FIELD_UNIVERSAL_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: 'cb2b03b8-b330-4025-b1c8-2d66040ce557',
      fieldMetadataUniversalIdentifier: EVENT_REQUEST_EVENT_PROJECT_FIELD_UNIVERSAL_IDENTIFIER,
      position: 2,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: 'f37b51bd-8b24-4ca4-9617-431a0e7e07a1',
      fieldMetadataUniversalIdentifier: EVENT_REQUEST_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
      position: 3,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: '8dd0b1a7-c0ba-4f60-8973-a8964bf7dc12',
      fieldMetadataUniversalIdentifier: EVENT_REQUEST_RATING_FIELD_UNIVERSAL_IDENTIFIER,
      position: 4,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: '39ad08bc-ea17-4fc2-b1f4-d72c4a4a68a0',
      fieldMetadataUniversalIdentifier: EVENT_REQUEST_WENT_WELL_FIELD_UNIVERSAL_IDENTIFIER,
      position: 5,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: '88235c3b-3d09-4cca-af9a-0087eea535e2',
      fieldMetadataUniversalIdentifier: EVENT_REQUEST_TO_IMPROVE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 6,
      isVisible: true,
      size: 150
    }
  ],
  filters: [
    {
      universalIdentifier: '23647c56-0d98-4af2-89d3-96ee63756ebe',
      fieldMetadataUniversalIdentifier: EVENT_REQUEST_HOST_VENUE_FIELD_UNIVERSAL_IDENTIFIER,
      operand: 'IS',
      value: { selectedRecordIds: [], isCurrentRecordSelected: true }
    }
  ],
  sorts: [
    {
      universalIdentifier: '8d69e2a4-7cb1-4d7b-9b5c-e06de22a664e',
      fieldMetadataUniversalIdentifier: EVENT_REQUEST_STARTS_ON_FIELD_UNIVERSAL_IDENTIFIER,
      direction: 'DESC'
    }
  ]
});
