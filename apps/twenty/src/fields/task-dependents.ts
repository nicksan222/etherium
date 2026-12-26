import {
  TASK_DEPENDENTS_FIELD_UNIVERSAL_IDENTIFIER,
  TASK_DEPENDS_ON_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/task';
import { defineField, FieldType, RelationType, STANDARD_OBJECT } from 'twenty-sdk/define';

export default defineField({
  objectUniversalIdentifier: STANDARD_OBJECT.task.universalIdentifier,
  universalIdentifier: TASK_DEPENDENTS_FIELD_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'dependents',
  label: 'Attività che dipendono',
  icon: 'IconArrowsJoin',
  relationTargetObjectMetadataUniversalIdentifier: STANDARD_OBJECT.task.universalIdentifier,
  relationTargetFieldMetadataUniversalIdentifier: TASK_DEPENDS_ON_FIELD_UNIVERSAL_IDENTIFIER,
  universalSettings: { relationType: RelationType.ONE_TO_MANY }
});
