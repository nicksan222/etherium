import { OPPORTUNITY_EVENT_TYPE_FIELD_UNIVERSAL_IDENTIFIER } from 'src/constants/opportunity';
import { defineField, FieldType, STANDARD_OBJECT } from 'twenty-sdk/define';

export default defineField({
  objectUniversalIdentifier: STANDARD_OBJECT.opportunity.universalIdentifier,
  universalIdentifier: OPPORTUNITY_EVENT_TYPE_FIELD_UNIVERSAL_IDENTIFIER,
  type: FieldType.TEXT,
  name: 'eventType',
  label: 'Tipo di evento',
  icon: 'IconCategory'
});
