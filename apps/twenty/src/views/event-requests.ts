import { EVENT_REQUESTS_VIEW_UNIVERSAL_IDENTIFIER } from 'src/constants/event-project';
import {
  EVENT_REQUEST_EVENT_PROJECT_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_HOST_VENUE_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_PROPOSED_PRICE_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_REPLY_BY_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_SUPPLIER_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_VENUE_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/event-request';
import { defineView } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: EVENT_REQUESTS_VIEW_UNIVERSAL_IDENTIFIER,
  name: 'Sedi e fornitori',
  objectUniversalIdentifier: EVENT_REQUEST_UNIVERSAL_IDENTIFIER,
  type: 'TABLE_WIDGET',
  icon: 'IconMessageQuestion',
  position: 0,
  fields: [
    {
      universalIdentifier: '7e166835-702a-4adb-8e07-8d54a8e3221c',
      fieldMetadataUniversalIdentifier: EVENT_REQUEST_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 220
    },
    {
      universalIdentifier: 'f5859ea6-0a7f-4dcf-bd47-f7c1eb425c4d',
      fieldMetadataUniversalIdentifier: EVENT_REQUEST_VENUE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: '532d0575-58d2-421e-9fff-702162a12c73',
      fieldMetadataUniversalIdentifier: EVENT_REQUEST_SUPPLIER_FIELD_UNIVERSAL_IDENTIFIER,
      position: 2,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: 'fee62f07-1460-4849-a22b-3869ab8cda15',
      fieldMetadataUniversalIdentifier: EVENT_REQUEST_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
      position: 3,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: 'f2093c38-ff97-4170-ba4d-f9709a947dd8',
      fieldMetadataUniversalIdentifier: EVENT_REQUEST_REPLY_BY_FIELD_UNIVERSAL_IDENTIFIER,
      position: 4,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: 'd969c8df-05a9-4249-b16a-ca0a8cdb4071',
      fieldMetadataUniversalIdentifier: EVENT_REQUEST_PROPOSED_PRICE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 5,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: '7a2b8be9-e1c5-4d48-9a16-a905a7ff1241',
      fieldMetadataUniversalIdentifier: EVENT_REQUEST_HOST_VENUE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 6,
      isVisible: true,
      size: 150
    }
  ],
  filters: [
    {
      universalIdentifier: '972002d6-9288-481c-bee7-4e78f1c39d39',
      fieldMetadataUniversalIdentifier: EVENT_REQUEST_EVENT_PROJECT_FIELD_UNIVERSAL_IDENTIFIER,
      operand: 'IS',
      value: { selectedRecordIds: [], isCurrentRecordSelected: true }
    }
  ],
  sorts: [
    {
      universalIdentifier: '761a068c-714f-4fae-b6bb-fed7ab19a14b',
      fieldMetadataUniversalIdentifier: EVENT_REQUEST_REPLY_BY_FIELD_UNIVERSAL_IDENTIFIER,
      direction: 'ASC'
    }
  ]
});
