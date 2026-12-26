import {
  EVENT_PROJECT_TASKS_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_PROJECT_UNIVERSAL_IDENTIFIER
} from 'src/constants/event-project';
import { TASK_EVENT_PROJECT_FIELD_UNIVERSAL_IDENTIFIER } from 'src/constants/task';
import { defineField, FieldType, RelationType, STANDARD_OBJECT } from 'twenty-sdk/define';

export default defineField({
  objectUniversalIdentifier: EVENT_PROJECT_UNIVERSAL_IDENTIFIER,
  universalIdentifier: EVENT_PROJECT_TASKS_FIELD_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'tasks',
  label: 'Attività',
  icon: 'IconCheckbox',
  relationTargetObjectMetadataUniversalIdentifier: STANDARD_OBJECT.task.universalIdentifier,
  relationTargetFieldMetadataUniversalIdentifier: TASK_EVENT_PROJECT_FIELD_UNIVERSAL_IDENTIFIER,
  universalSettings: { relationType: RelationType.ONE_TO_MANY }
});
