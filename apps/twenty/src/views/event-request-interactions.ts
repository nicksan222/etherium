import { EVENT_REQUEST_INTERACTIONS_VIEW_UNIVERSAL_IDENTIFIER } from 'src/constants/event-request';
import {
  INTERACTION_CHANNEL_FIELD_UNIVERSAL_IDENTIFIER,
  INTERACTION_DIRECTION_FIELD_UNIVERSAL_IDENTIFIER,
  INTERACTION_EVENT_REQUEST_FIELD_UNIVERSAL_IDENTIFIER,
  INTERACTION_FOLLOW_UP_ON_FIELD_UNIVERSAL_IDENTIFIER,
  INTERACTION_HAPPENED_AT_FIELD_UNIVERSAL_IDENTIFIER,
  INTERACTION_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  INTERACTION_OUTCOME_FIELD_UNIVERSAL_IDENTIFIER,
  INTERACTION_SUMMARY_FIELD_UNIVERSAL_IDENTIFIER,
  INTERACTION_UNIVERSAL_IDENTIFIER
} from 'src/constants/interaction';
import { APPLICATION_UNIVERSAL_IDENTIFIER } from 'src/constants/universal-identifiers';
import { defineView, getFieldUniversalIdentifier } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: EVENT_REQUEST_INTERACTIONS_VIEW_UNIVERSAL_IDENTIFIER,
  name: 'Interazioni',
  objectUniversalIdentifier: INTERACTION_UNIVERSAL_IDENTIFIER,
  type: 'TABLE_WIDGET',
  icon: 'IconMessages',
  position: 0,
  fields: [
    {
      universalIdentifier: '8b5769dd-146e-496b-a07c-3a3a47426c53',
      fieldMetadataUniversalIdentifier: INTERACTION_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 220
    },
    {
      universalIdentifier: '4de0252a-56fc-4137-9c8f-5caa95710af7',
      fieldMetadataUniversalIdentifier: INTERACTION_HAPPENED_AT_FIELD_UNIVERSAL_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: 'ef2eec44-dda6-42ca-9269-1db8c45c332b',
      fieldMetadataUniversalIdentifier: INTERACTION_CHANNEL_FIELD_UNIVERSAL_IDENTIFIER,
      position: 2,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: '7ac8a6e4-01a2-4a00-a717-34884b9cb08f',
      fieldMetadataUniversalIdentifier: INTERACTION_DIRECTION_FIELD_UNIVERSAL_IDENTIFIER,
      position: 3,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: 'bdade831-3dc7-4925-9115-ed9815fde775',
      fieldMetadataUniversalIdentifier: INTERACTION_OUTCOME_FIELD_UNIVERSAL_IDENTIFIER,
      position: 4,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: 'b79cdd5e-2a6b-4550-926e-b841aafd632f',
      fieldMetadataUniversalIdentifier: INTERACTION_SUMMARY_FIELD_UNIVERSAL_IDENTIFIER,
      position: 5,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: 'acd1a13a-5a4a-4b3c-a9a3-708d15b5dea1',
      fieldMetadataUniversalIdentifier: INTERACTION_FOLLOW_UP_ON_FIELD_UNIVERSAL_IDENTIFIER,
      position: 6,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: '97b0f78e-41e0-4d6c-8994-c03045084602',
      fieldMetadataUniversalIdentifier: getFieldUniversalIdentifier({
        applicationUniversalIdentifier: APPLICATION_UNIVERSAL_IDENTIFIER,
        objectUniversalIdentifier: INTERACTION_UNIVERSAL_IDENTIFIER,
        name: 'createdBy'
      }),
      position: 7,
      isVisible: true,
      size: 150
    }
  ],
  filters: [
    {
      universalIdentifier: '15cae846-4cf7-473a-9343-d1b2f86fcd58',
      fieldMetadataUniversalIdentifier: INTERACTION_EVENT_REQUEST_FIELD_UNIVERSAL_IDENTIFIER,
      operand: 'IS',
      value: { selectedRecordIds: [], isCurrentRecordSelected: true }
    }
  ],
  sorts: [
    {
      universalIdentifier: 'a969e36d-cc67-4aad-b041-45415b5295d1',
      fieldMetadataUniversalIdentifier: INTERACTION_HAPPENED_AT_FIELD_UNIVERSAL_IDENTIFIER,
      direction: 'DESC'
    }
  ]
});
