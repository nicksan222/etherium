import {
  ACTION_LOG_ACTOR_KIND_FIELD_UNIVERSAL_IDENTIFIER,
  ACTION_LOG_COMMAND_FIELD_UNIVERSAL_IDENTIFIER,
  ACTION_LOG_FINISHED_AT_FIELD_UNIVERSAL_IDENTIFIER,
  ACTION_LOG_IDEMPOTENCY_KEY_FIELD_UNIVERSAL_IDENTIFIER,
  ACTION_LOG_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
  ACTION_LOG_UNIVERSAL_IDENTIFIER
} from 'src/constants/action-log';
import { defineView } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: 'a84b7bb4-df19-499c-aa45-b176d97607f1',
  name: 'Registro azioni',
  objectUniversalIdentifier: ACTION_LOG_UNIVERSAL_IDENTIFIER,
  type: 'TABLE',
  icon: 'IconListCheck',
  position: 0,
  fields: [
    {
      universalIdentifier: '4e1f11e7-1e41-4db2-add4-5fdb1966de07',
      fieldMetadataUniversalIdentifier: ACTION_LOG_IDEMPOTENCY_KEY_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 240
    },
    {
      universalIdentifier: '57d17764-f058-4853-ae9c-ff4e6398f597',
      fieldMetadataUniversalIdentifier: ACTION_LOG_COMMAND_FIELD_UNIVERSAL_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '75e10506-b46c-4df6-813c-b182fedf5152',
      fieldMetadataUniversalIdentifier: ACTION_LOG_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
      position: 2,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'b4fc2455-17c4-41a7-88ff-3ae19f56c179',
      fieldMetadataUniversalIdentifier: ACTION_LOG_ACTOR_KIND_FIELD_UNIVERSAL_IDENTIFIER,
      position: 3,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'b5eae1f7-9a92-438f-b6ca-9b9ff892afc9',
      fieldMetadataUniversalIdentifier: ACTION_LOG_FINISHED_AT_FIELD_UNIVERSAL_IDENTIFIER,
      position: 4,
      isVisible: true,
      size: 160
    }
  ]
});
