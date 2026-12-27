import {
  EVENT_REQUEST_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_VENUE_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/event-request';
import {
  VENUE_EVENT_REQUESTS_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_UNIVERSAL_IDENTIFIER
} from 'src/constants/venue';
import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  objectUniversalIdentifier: VENUE_UNIVERSAL_IDENTIFIER,
  universalIdentifier: VENUE_EVENT_REQUESTS_FIELD_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'eventRequests',
  label: 'Richieste per eventi',
  icon: 'IconMessageQuestion',
  relationTargetObjectMetadataUniversalIdentifier: EVENT_REQUEST_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier: EVENT_REQUEST_VENUE_FIELD_UNIVERSAL_IDENTIFIER,
  universalSettings: { relationType: RelationType.ONE_TO_MANY }
});
