import {
  EVENT_PROJECT_SESSIONS_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_PROJECT_UNIVERSAL_IDENTIFIER
} from 'src/constants/event-project';
import {
  EVENT_SESSION_EVENT_PROJECT_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_SESSION_UNIVERSAL_IDENTIFIER
} from 'src/constants/event-session';
import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  objectUniversalIdentifier: EVENT_PROJECT_UNIVERSAL_IDENTIFIER,
  universalIdentifier: EVENT_PROJECT_SESSIONS_FIELD_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'sessions',
  label: 'Sessioni',
  icon: 'IconClock',
  relationTargetObjectMetadataUniversalIdentifier: EVENT_SESSION_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier:
    EVENT_SESSION_EVENT_PROJECT_FIELD_UNIVERSAL_IDENTIFIER,
  universalSettings: { relationType: RelationType.ONE_TO_MANY }
});
