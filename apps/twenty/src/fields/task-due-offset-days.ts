import { TASK_DUE_OFFSET_DAYS_FIELD_UNIVERSAL_IDENTIFIER } from 'src/constants/task';
import { defineField, FieldType, STANDARD_OBJECT } from 'twenty-sdk/define';

export default defineField({
  objectUniversalIdentifier: STANDARD_OBJECT.task.universalIdentifier,
  universalIdentifier: TASK_DUE_OFFSET_DAYS_FIELD_UNIVERSAL_IDENTIFIER,
  type: FieldType.NUMBER,
  name: 'dueOffsetDays',
  label: 'Giorni dalla data dell’evento',
  icon: 'IconCalendarTime',
  isUIEditable: false
});
