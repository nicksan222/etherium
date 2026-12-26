import { EVENT_TASKS_VIEW_UNIVERSAL_IDENTIFIER } from 'src/constants/event-project';
import {
  TASK_DEPENDS_ON_FIELD_UNIVERSAL_IDENTIFIER,
  TASK_EVENT_PROJECT_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/task';
import { defineView, STANDARD_OBJECT } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: EVENT_TASKS_VIEW_UNIVERSAL_IDENTIFIER,
  name: 'Attività',
  objectUniversalIdentifier: STANDARD_OBJECT.task.universalIdentifier,
  type: 'TABLE_WIDGET',
  icon: 'IconCheckbox',
  position: 0,
  fields: [
    {
      universalIdentifier: 'c431d9dd-b39d-4ebd-b131-d226107eb537',
      fieldMetadataUniversalIdentifier: STANDARD_OBJECT.task.fields.title.universalIdentifier,
      position: 0,
      isVisible: true,
      size: 220
    },
    {
      universalIdentifier: '7f9d53ee-20fd-4450-bf53-405497e21903',
      fieldMetadataUniversalIdentifier: STANDARD_OBJECT.task.fields.status.universalIdentifier,
      position: 1,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: 'a063a50a-49ad-4793-be00-5bf2dc33d90a',
      fieldMetadataUniversalIdentifier: STANDARD_OBJECT.task.fields.dueAt.universalIdentifier,
      position: 2,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: 'ecd72a4b-8c33-4e8a-8419-e3cf7427f0e3',
      fieldMetadataUniversalIdentifier: STANDARD_OBJECT.task.fields.assignee.universalIdentifier,
      position: 3,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: 'ff5f699f-aa9c-4b51-9c1a-2f632c2699aa',
      fieldMetadataUniversalIdentifier: TASK_DEPENDS_ON_FIELD_UNIVERSAL_IDENTIFIER,
      position: 4,
      isVisible: true,
      size: 150
    }
  ],
  filters: [
    {
      universalIdentifier: 'b933169a-6b18-4736-a4a7-b3361eb189ec',
      fieldMetadataUniversalIdentifier: TASK_EVENT_PROJECT_FIELD_UNIVERSAL_IDENTIFIER,
      operand: 'IS',
      value: { selectedRecordIds: [], isCurrentRecordSelected: true }
    }
  ],
  sorts: [
    {
      universalIdentifier: '1b459e67-bc62-413d-a9ef-1db28693e0bd',
      fieldMetadataUniversalIdentifier: STANDARD_OBJECT.task.fields.dueAt.universalIdentifier,
      direction: 'ASC'
    }
  ]
});
