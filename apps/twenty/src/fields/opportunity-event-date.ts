import { OPPORTUNITY_EVENT_DATE_FIELD_UNIVERSAL_IDENTIFIER } from 'src/constants/opportunity';
import { defineField, FieldType, STANDARD_OBJECT } from 'twenty-sdk/define';

export default defineField({
  objectUniversalIdentifier: STANDARD_OBJECT.opportunity.universalIdentifier,
  universalIdentifier: OPPORTUNITY_EVENT_DATE_FIELD_UNIVERSAL_IDENTIFIER,
  type: FieldType.DATE,
  name: 'eventDate',
  label: 'Data dell’evento',
  icon: 'IconCalendar'
});
