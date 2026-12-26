import {
  TEMPLATE_ITEM_BUDGET_DIRECTION_FIELD_UNIVERSAL_IDENTIFIER,
  TEMPLATE_ITEM_UNIVERSAL_IDENTIFIER
} from 'src/constants/template-item';
import { defineField, FieldType } from 'twenty-sdk/define';

export default defineField({
  objectUniversalIdentifier: TEMPLATE_ITEM_UNIVERSAL_IDENTIFIER,
  universalIdentifier: TEMPLATE_ITEM_BUDGET_DIRECTION_FIELD_UNIVERSAL_IDENTIFIER,
  type: FieldType.SELECT,
  name: 'budgetDirection',
  label: 'Costo o ricavo',
  icon: 'IconArrowsExchange',
  options: [
    { value: 'COST', label: 'Costo', color: 'gray', position: 0 },
    { value: 'REVENUE', label: 'Ricavo', color: 'blue', position: 1 }
  ]
});
