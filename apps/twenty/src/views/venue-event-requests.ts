import {
  EVENT_REQUEST_EVENT_PROJECT_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_PROPOSED_PRICE_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_RATING_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_STARTS_ON_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_TO_IMPROVE_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_VENUE_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/event-request';
import { VENUE_EVENT_REQUESTS_VIEW_UNIVERSAL_IDENTIFIER } from 'src/constants/venue';
import { defineView } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: VENUE_EVENT_REQUESTS_VIEW_UNIVERSAL_IDENTIFIER,
  name: 'Richieste',
  objectUniversalIdentifier: EVENT_REQUEST_UNIVERSAL_IDENTIFIER,
  type: 'TABLE_WIDGET',
  icon: 'IconMessageQuestion',
  position: 0,
  fields: [
    {
      universalIdentifier: 'c5ec2ec7-30cb-4d24-a06f-a47491dad397',
      fieldMetadataUniversalIdentifier: EVENT_REQUEST_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 220
    },
    {
      universalIdentifier: 'cb04bfed-2a18-4a67-86a8-8e18392aa569',
      fieldMetadataUniversalIdentifier: EVENT_REQUEST_EVENT_PROJECT_FIELD_UNIVERSAL_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: 'd48be224-782c-4760-ac7f-4d0058776e18',
      fieldMetadataUniversalIdentifier: EVENT_REQUEST_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
      position: 2,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: 'e64a64cd-116b-4cee-9526-a58be8604690',
      fieldMetadataUniversalIdentifier: EVENT_REQUEST_STARTS_ON_FIELD_UNIVERSAL_IDENTIFIER,
      position: 3,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: '4116a75c-c6d1-4299-895e-633b09969dbb',
      fieldMetadataUniversalIdentifier: EVENT_REQUEST_PROPOSED_PRICE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 4,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: 'b42c85ca-b039-4b77-8e45-eab948ffb5e6',
      fieldMetadataUniversalIdentifier: EVENT_REQUEST_RATING_FIELD_UNIVERSAL_IDENTIFIER,
      position: 5,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: '5f802d3a-488a-4d18-9f2f-832b19202a8a',
      fieldMetadataUniversalIdentifier: EVENT_REQUEST_TO_IMPROVE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 6,
      isVisible: true,
      size: 150
    }
  ],
  filters: [
    {
      universalIdentifier: 'ab083721-104d-4ad0-b882-823ccf3b227c',
      fieldMetadataUniversalIdentifier: EVENT_REQUEST_VENUE_FIELD_UNIVERSAL_IDENTIFIER,
      operand: 'IS',
      value: { selectedRecordIds: [], isCurrentRecordSelected: true }
    }
  ],
  sorts: [
    {
      universalIdentifier: 'f1c0dd72-7259-4c9f-88f0-aa8e6af58813',
      fieldMetadataUniversalIdentifier: EVENT_REQUEST_STARTS_ON_FIELD_UNIVERSAL_IDENTIFIER,
      direction: 'DESC'
    }
  ]
});
