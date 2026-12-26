import {
  TEMPLATE_ITEM_BUDGET_BASIS_FIELD_UNIVERSAL_IDENTIFIER,
  TEMPLATE_ITEM_UNIVERSAL_IDENTIFIER
} from 'src/constants/template-item';
import { defineField, FieldType } from 'twenty-sdk/define';

export default defineField({
  objectUniversalIdentifier: TEMPLATE_ITEM_UNIVERSAL_IDENTIFIER,
  universalIdentifier: TEMPLATE_ITEM_BUDGET_BASIS_FIELD_UNIVERSAL_IDENTIFIER,
  type: FieldType.SELECT,
  name: 'budgetBasis',
  label: 'Calcolo',
  icon: 'IconMathSymbols',
  options: [
    { value: 'FIXED', label: 'Fisso', color: 'gray', position: 0 },
    { value: 'PER_GUEST', label: 'Per ospite', color: 'blue', position: 1 }
  ]
});
