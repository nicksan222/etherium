import {
  ACTION_LOG_ACTOR_KIND_FIELD_UNIVERSAL_IDENTIFIER,
  ACTION_LOG_ACTOR_MEMBER_ID_FIELD_UNIVERSAL_IDENTIFIER,
  ACTION_LOG_COMMAND_FIELD_UNIVERSAL_IDENTIFIER,
  ACTION_LOG_DELETE_AFTER_FIELD_UNIVERSAL_IDENTIFIER,
  ACTION_LOG_ERROR_CODE_FIELD_UNIVERSAL_IDENTIFIER,
  ACTION_LOG_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
  ACTION_LOG_FINISHED_AT_FIELD_UNIVERSAL_IDENTIFIER,
  ACTION_LOG_IDEMPOTENCY_KEY_FIELD_UNIVERSAL_IDENTIFIER,
  ACTION_LOG_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
  ACTION_LOG_SUBJECT_ID_FIELD_UNIVERSAL_IDENTIFIER,
  ACTION_LOG_SUBJECT_TYPE_FIELD_UNIVERSAL_IDENTIFIER,
  ACTION_LOG_UNIVERSAL_IDENTIFIER
} from 'src/constants/action-log';
import { defineView } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: ACTION_LOG_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
  name: 'Azione registrata: campi',
  objectUniversalIdentifier: ACTION_LOG_UNIVERSAL_IDENTIFIER,
  type: 'FIELDS_WIDGET',
  icon: 'IconListDetails',
  position: 0,
  fields: [
    {
      universalIdentifier: 'e307e693-eb1d-48a4-8791-69813e104f37',
      fieldMetadataUniversalIdentifier: ACTION_LOG_IDEMPOTENCY_KEY_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 240
    },
    {
      universalIdentifier: '85276a7b-5b38-4a70-a825-73b06a58050b',
      fieldMetadataUniversalIdentifier: ACTION_LOG_COMMAND_FIELD_UNIVERSAL_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'cfd29d3d-2e27-4de6-963d-388fa2eff2f3',
      fieldMetadataUniversalIdentifier: ACTION_LOG_ACTOR_KIND_FIELD_UNIVERSAL_IDENTIFIER,
      position: 2,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '3dc35985-40ea-4d71-a93a-2dd116216fc1',
      fieldMetadataUniversalIdentifier: ACTION_LOG_ACTOR_MEMBER_ID_FIELD_UNIVERSAL_IDENTIFIER,
      position: 3,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'e76a2573-c99f-417c-852a-45e16d5120ed',
      fieldMetadataUniversalIdentifier: ACTION_LOG_SUBJECT_TYPE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 4,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '0e9d5b26-2088-4eed-9e34-46eb2a14f3cb',
      fieldMetadataUniversalIdentifier: ACTION_LOG_SUBJECT_ID_FIELD_UNIVERSAL_IDENTIFIER,
      position: 5,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '2a211cbf-d6f5-4c59-92d9-44ae3bc7de42',
      fieldMetadataUniversalIdentifier: ACTION_LOG_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
      position: 6,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'cd91bf3b-bb30-45b8-a65e-2b71f1ae7eeb',
      fieldMetadataUniversalIdentifier: ACTION_LOG_ERROR_CODE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 7,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'b11fff24-5857-4360-baa4-a1c2c65c71bc',
      fieldMetadataUniversalIdentifier: ACTION_LOG_FINISHED_AT_FIELD_UNIVERSAL_IDENTIFIER,
      position: 8,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '17a46e2f-432b-4661-b042-2e6cd8eaef2e',
      fieldMetadataUniversalIdentifier: ACTION_LOG_DELETE_AFTER_FIELD_UNIVERSAL_IDENTIFIER,
      position: 9,
      isVisible: true,
      size: 160
    }
  ]
});
