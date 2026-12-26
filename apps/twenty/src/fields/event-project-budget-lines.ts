import {
  BUDGET_LINE_EVENT_PROJECT_FIELD_UNIVERSAL_IDENTIFIER,
  BUDGET_LINE_UNIVERSAL_IDENTIFIER
} from 'src/constants/budget-line';
import {
  EVENT_PROJECT_BUDGET_LINES_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_PROJECT_UNIVERSAL_IDENTIFIER
} from 'src/constants/event-project';
import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  objectUniversalIdentifier: EVENT_PROJECT_UNIVERSAL_IDENTIFIER,
  universalIdentifier: EVENT_PROJECT_BUDGET_LINES_FIELD_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'budgetLines',
  label: 'Voci di budget',
  icon: 'IconReceipt',
  relationTargetObjectMetadataUniversalIdentifier: BUDGET_LINE_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier:
    BUDGET_LINE_EVENT_PROJECT_FIELD_UNIVERSAL_IDENTIFIER,
  universalSettings: { relationType: RelationType.ONE_TO_MANY }
});
