import { TASK_TEMPLATE_ITEM_KEY_FIELD_UNIVERSAL_IDENTIFIER } from 'src/constants/task';
import { defineField, FieldType, STANDARD_OBJECT } from 'twenty-sdk/define';

export default defineField({
  objectUniversalIdentifier: STANDARD_OBJECT.task.universalIdentifier,
  universalIdentifier: TASK_TEMPLATE_ITEM_KEY_FIELD_UNIVERSAL_IDENTIFIER,
  type: FieldType.TEXT,
  name: 'templateItemKey',
  label: 'Chiave del modello',
  description: 'Un modello riapplicato ritrova le attività che ha già creato',
  icon: 'IconKey',
  isUnique: true,
  isUIEditable: false
});
