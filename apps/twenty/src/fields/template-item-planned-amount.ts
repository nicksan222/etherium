import {
  TEMPLATE_ITEM_PLANNED_AMOUNT_FIELD_UNIVERSAL_IDENTIFIER,
  TEMPLATE_ITEM_UNIVERSAL_IDENTIFIER
} from 'src/constants/template-item';
import { defineField, FieldType } from 'twenty-sdk/define';

export default defineField({
  objectUniversalIdentifier: TEMPLATE_ITEM_UNIVERSAL_IDENTIFIER,
  universalIdentifier: TEMPLATE_ITEM_PLANNED_AMOUNT_FIELD_UNIVERSAL_IDENTIFIER,
  type: FieldType.CURRENCY,
  name: 'plannedAmount',
  label: 'Importo previsto',
  icon: 'IconCurrencyEuro',
  universalSettings: { format: 'full', decimals: 2 },
  defaultValue: { amountMicros: null, currencyCode: "'EUR'" }
});
