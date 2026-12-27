import {
  INTERACTION_CHANNEL_FIELD_UNIVERSAL_IDENTIFIER,
  INTERACTION_DIRECTION_FIELD_UNIVERSAL_IDENTIFIER,
  INTERACTION_FOLLOW_UP_ON_FIELD_UNIVERSAL_IDENTIFIER,
  INTERACTION_HAPPENED_AT_FIELD_UNIVERSAL_IDENTIFIER,
  INTERACTION_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  INTERACTION_OUTCOME_FIELD_UNIVERSAL_IDENTIFIER,
  INTERACTION_SUMMARY_FIELD_UNIVERSAL_IDENTIFIER,
  INTERACTION_SUPPLIER_FIELD_UNIVERSAL_IDENTIFIER,
  INTERACTION_UNIVERSAL_IDENTIFIER
} from 'src/constants/interaction';
import { SUPPLIER_INTERACTIONS_VIEW_UNIVERSAL_IDENTIFIER } from 'src/constants/supplier';
import { APPLICATION_UNIVERSAL_IDENTIFIER } from 'src/constants/universal-identifiers';
import { defineView, getFieldUniversalIdentifier } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: SUPPLIER_INTERACTIONS_VIEW_UNIVERSAL_IDENTIFIER,
  name: 'Interazioni',
  objectUniversalIdentifier: INTERACTION_UNIVERSAL_IDENTIFIER,
  type: 'TABLE_WIDGET',
  icon: 'IconMessages',
  position: 0,
  fields: [
    {
      universalIdentifier: 'cb0313ac-4b29-4488-ba3c-e9fc496da147',
      fieldMetadataUniversalIdentifier: INTERACTION_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 220
    },
    {
      universalIdentifier: 'c16d3d6b-762e-4dc6-9e88-91e9afd7490a',
      fieldMetadataUniversalIdentifier: INTERACTION_HAPPENED_AT_FIELD_UNIVERSAL_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: '72d46cbd-d86c-4ed7-b206-6d1286b37df1',
      fieldMetadataUniversalIdentifier: INTERACTION_CHANNEL_FIELD_UNIVERSAL_IDENTIFIER,
      position: 2,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: '81be619d-ea4c-4ae4-ae1c-fa52b11bf915',
      fieldMetadataUniversalIdentifier: INTERACTION_DIRECTION_FIELD_UNIVERSAL_IDENTIFIER,
      position: 3,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: 'd92824f9-5ccf-44fa-a723-3fe1e2eb6b63',
      fieldMetadataUniversalIdentifier: INTERACTION_OUTCOME_FIELD_UNIVERSAL_IDENTIFIER,
      position: 4,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: '8412cedc-3b30-4f81-bc41-e5132b665b20',
      fieldMetadataUniversalIdentifier: INTERACTION_SUMMARY_FIELD_UNIVERSAL_IDENTIFIER,
      position: 5,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: 'bcb4a0f0-ecb8-42c1-90bb-9cfe2573699f',
      fieldMetadataUniversalIdentifier: INTERACTION_FOLLOW_UP_ON_FIELD_UNIVERSAL_IDENTIFIER,
      position: 6,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: 'e836cbf5-9c46-4e79-8fb0-56603fec8323',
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
      universalIdentifier: '9ea7a953-4862-4ff6-9a19-1e42b050293c',
      fieldMetadataUniversalIdentifier: INTERACTION_SUPPLIER_FIELD_UNIVERSAL_IDENTIFIER,
      operand: 'IS',
      value: { selectedRecordIds: [], isCurrentRecordSelected: true }
    }
  ],
  sorts: [
    {
      universalIdentifier: '7ddafa2e-efdb-437d-b4c5-b29c3e344e23',
      fieldMetadataUniversalIdentifier: INTERACTION_HAPPENED_AT_FIELD_UNIVERSAL_IDENTIFIER,
      direction: 'DESC'
    }
  ]
});
