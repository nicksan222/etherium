import {
  TASK_DEPENDENTS_FIELD_UNIVERSAL_IDENTIFIER,
  TASK_DEPENDS_ON_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/task';
import {
  defineField,
  FieldType,
  OnDeleteAction,
  RelationType,
  STANDARD_OBJECT
} from 'twenty-sdk/define';

export default defineField({
  objectUniversalIdentifier: STANDARD_OBJECT.task.universalIdentifier,
  universalIdentifier: TASK_DEPENDS_ON_FIELD_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'dependsOn',
  label: 'Dipende da',
  icon: 'IconArrowsSplit',
  relationTargetObjectMetadataUniversalIdentifier: STANDARD_OBJECT.task.universalIdentifier,
  relationTargetFieldMetadataUniversalIdentifier: TASK_DEPENDENTS_FIELD_UNIVERSAL_IDENTIFIER,
  universalSettings: {
    relationType: RelationType.MANY_TO_ONE,
    onDelete: OnDeleteAction.SET_NULL,
    joinColumnName: 'dependsOnId'
  }
});
