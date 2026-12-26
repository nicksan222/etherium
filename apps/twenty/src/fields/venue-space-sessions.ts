import {
  EVENT_SESSION_SPACE_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_SESSION_UNIVERSAL_IDENTIFIER
} from 'src/constants/event-session';
import {
  VENUE_SPACE_SESSIONS_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_SPACE_UNIVERSAL_IDENTIFIER
} from 'src/constants/venue-space';
import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  objectUniversalIdentifier: VENUE_SPACE_UNIVERSAL_IDENTIFIER,
  universalIdentifier: VENUE_SPACE_SESSIONS_FIELD_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'sessions',
  label: 'Sessioni',
  icon: 'IconClock',
  relationTargetObjectMetadataUniversalIdentifier: EVENT_SESSION_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier: EVENT_SESSION_SPACE_FIELD_UNIVERSAL_IDENTIFIER,
  universalSettings: { relationType: RelationType.ONE_TO_MANY }
});
