import {
  EVENT_REQUEST_SUPPLIER_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_UNIVERSAL_IDENTIFIER
} from 'src/constants/event-request';
import {
  SUPPLIER_EVENT_REQUESTS_FIELD_UNIVERSAL_IDENTIFIER,
  SUPPLIER_UNIVERSAL_IDENTIFIER
} from 'src/constants/supplier';
import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  objectUniversalIdentifier: SUPPLIER_UNIVERSAL_IDENTIFIER,
  universalIdentifier: SUPPLIER_EVENT_REQUESTS_FIELD_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'eventRequests',
  label: 'Richieste per eventi',
  icon: 'IconMessageQuestion',
  relationTargetObjectMetadataUniversalIdentifier: EVENT_REQUEST_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier: EVENT_REQUEST_SUPPLIER_FIELD_UNIVERSAL_IDENTIFIER,
  universalSettings: { relationType: RelationType.ONE_TO_MANY }
});
