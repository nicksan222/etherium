import {
  INTERACTION_CHANNEL_FIELD_UNIVERSAL_IDENTIFIER,
  INTERACTION_DIRECTION_FIELD_UNIVERSAL_IDENTIFIER,
  INTERACTION_FOLLOW_UP_ON_FIELD_UNIVERSAL_IDENTIFIER,
  INTERACTION_HAPPENED_AT_FIELD_UNIVERSAL_IDENTIFIER,
  INTERACTION_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  INTERACTION_OUTCOME_FIELD_UNIVERSAL_IDENTIFIER,
  INTERACTION_SUMMARY_FIELD_UNIVERSAL_IDENTIFIER,
  INTERACTION_UNIVERSAL_IDENTIFIER,
  INTERACTION_VENUE_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/interaction';
import { APPLICATION_UNIVERSAL_IDENTIFIER } from 'src/constants/universal-identifiers';
import { VENUE_INTERACTIONS_VIEW_UNIVERSAL_IDENTIFIER } from 'src/constants/venue';
import { defineView, getFieldUniversalIdentifier } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: VENUE_INTERACTIONS_VIEW_UNIVERSAL_IDENTIFIER,
  name: 'Interazioni',
  objectUniversalIdentifier: INTERACTION_UNIVERSAL_IDENTIFIER,
  type: 'TABLE_WIDGET',
  icon: 'IconMessages',
  position: 0,
  fields: [
    {
      universalIdentifier: '5abede8b-bd58-4836-97be-139f9be7474e',
      fieldMetadataUniversalIdentifier: INTERACTION_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 220
    },
    {
      universalIdentifier: '8e0a6140-ae3e-4f64-876a-b6e69b5f83a9',
      fieldMetadataUniversalIdentifier: INTERACTION_HAPPENED_AT_FIELD_UNIVERSAL_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: '66180d66-2dc5-4db5-a72d-ad1e7bcfc5bb',
      fieldMetadataUniversalIdentifier: INTERACTION_CHANNEL_FIELD_UNIVERSAL_IDENTIFIER,
      position: 2,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: '60611bf8-3dd7-4790-af51-ba4915de6939',
      fieldMetadataUniversalIdentifier: INTERACTION_DIRECTION_FIELD_UNIVERSAL_IDENTIFIER,
      position: 3,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: 'ee3a4ffb-3b09-4f6a-9a07-28294974b8e8',
      fieldMetadataUniversalIdentifier: INTERACTION_OUTCOME_FIELD_UNIVERSAL_IDENTIFIER,
      position: 4,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: '79025dbe-ec1f-43a3-a4e6-a7b993a4e218',
      fieldMetadataUniversalIdentifier: INTERACTION_SUMMARY_FIELD_UNIVERSAL_IDENTIFIER,
      position: 5,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: '14aa2bba-6d0f-4fba-8a77-188083637478',
      fieldMetadataUniversalIdentifier: INTERACTION_FOLLOW_UP_ON_FIELD_UNIVERSAL_IDENTIFIER,
      position: 6,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: '8964719b-a7b5-41a1-b412-4019dbb0dce1',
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
      universalIdentifier: '4fcda8ca-2d47-4ad3-85cc-5d9733051737',
      fieldMetadataUniversalIdentifier: INTERACTION_VENUE_FIELD_UNIVERSAL_IDENTIFIER,
      operand: 'IS',
      value: { selectedRecordIds: [], isCurrentRecordSelected: true }
    }
  ],
  sorts: [
    {
      universalIdentifier: '3f62b5bd-873f-445e-bfbf-6e5009cf25d2',
      fieldMetadataUniversalIdentifier: INTERACTION_HAPPENED_AT_FIELD_UNIVERSAL_IDENTIFIER,
      direction: 'DESC'
    }
  ]
});
