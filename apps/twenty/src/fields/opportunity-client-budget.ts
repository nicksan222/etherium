import { OPPORTUNITY_CLIENT_BUDGET_FIELD_UNIVERSAL_IDENTIFIER } from 'src/constants/opportunity';
import { defineField, FieldType, STANDARD_OBJECT } from 'twenty-sdk/define';

export default defineField({
  objectUniversalIdentifier: STANDARD_OBJECT.opportunity.universalIdentifier,
  universalIdentifier: OPPORTUNITY_CLIENT_BUDGET_FIELD_UNIVERSAL_IDENTIFIER,
  type: FieldType.CURRENCY,
  name: 'clientBudget',
  label: 'Budget del cliente',
  icon: 'IconCurrencyEuro',
  universalSettings: { format: 'full', decimals: 2 },
  defaultValue: { amountMicros: null, currencyCode: "'EUR'" }
});
