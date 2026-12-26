import {
  BUDGET_LINE_BASIS_FIELD_UNIVERSAL_IDENTIFIER,
  BUDGET_LINE_CHOSEN_AMOUNT_FIELD_UNIVERSAL_IDENTIFIER,
  BUDGET_LINE_DIRECTION_FIELD_UNIVERSAL_IDENTIFIER,
  BUDGET_LINE_EVENT_PROJECT_FIELD_UNIVERSAL_IDENTIFIER,
  BUDGET_LINE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  BUDGET_LINE_PLANNED_AMOUNT_FIELD_UNIVERSAL_IDENTIFIER,
  BUDGET_LINE_SOURCE_FIELD_UNIVERSAL_IDENTIFIER,
  BUDGET_LINE_SOURCE_KEY_FIELD_UNIVERSAL_IDENTIFIER,
  BUDGET_LINE_UNIVERSAL_IDENTIFIER
} from 'src/constants/budget-line';
import {
  EVENT_PROJECT_BUDGET_LINES_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_PROJECT_UNIVERSAL_IDENTIFIER
} from 'src/constants/event-project';
import { defineObject, FieldType, OnDeleteAction, RelationType } from 'twenty-sdk/define';

export default defineObject({
  universalIdentifier: BUDGET_LINE_UNIVERSAL_IDENTIFIER,
  nameSingular: 'budgetLine',
  namePlural: 'budgetLines',
  labelSingular: 'Voce di budget',
  labelPlural: 'Voci di budget',
  description: 'Un costo o un ricavo di un evento.',
  icon: 'IconReceipt',
  labelIdentifierFieldMetadataUniversalIdentifier: BUDGET_LINE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  fields: [
    {
      universalIdentifier: BUDGET_LINE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'name',
      label: 'Nome',
      icon: 'IconAbc'
    },
    {
      universalIdentifier: BUDGET_LINE_EVENT_PROJECT_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.RELATION,
      name: 'eventProject',
      label: 'Evento',
      icon: 'IconCalendarEvent',
      relationTargetObjectMetadataUniversalIdentifier: EVENT_PROJECT_UNIVERSAL_IDENTIFIER,
      relationTargetFieldMetadataUniversalIdentifier:
        EVENT_PROJECT_BUDGET_LINES_FIELD_UNIVERSAL_IDENTIFIER,
      universalSettings: {
        relationType: RelationType.MANY_TO_ONE,
        onDelete: OnDeleteAction.CASCADE,
        joinColumnName: 'eventProjectId'
      }
    },
    {
      universalIdentifier: BUDGET_LINE_DIRECTION_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.SELECT,
      name: 'direction',
      label: 'Costo o ricavo',
      icon: 'IconArrowsExchange',
      options: [
        { value: 'COST', label: 'Costo', color: 'gray', position: 0 },
        { value: 'REVENUE', label: 'Ricavo', color: 'blue', position: 1 }
      ],
      defaultValue: "'COST'"
    },
    {
      universalIdentifier: BUDGET_LINE_BASIS_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.SELECT,
      name: 'basis',
      label: 'Calcolo',
      icon: 'IconMathSymbols',
      options: [
        { value: 'FIXED', label: 'Fisso', color: 'gray', position: 0 },
        { value: 'PER_GUEST', label: 'Per ospite', color: 'blue', position: 1 }
      ],
      defaultValue: "'FIXED'"
    },
    {
      universalIdentifier: BUDGET_LINE_PLANNED_AMOUNT_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.CURRENCY,
      name: 'plannedAmount',
      label: 'Importo previsto',
      icon: 'IconCurrencyEuro',
      universalSettings: { format: 'full', decimals: 2 },
      defaultValue: { amountMicros: null, currencyCode: "'EUR'" }
    },
    {
      universalIdentifier: BUDGET_LINE_CHOSEN_AMOUNT_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.CURRENCY,
      name: 'chosenAmount',
      label: 'Importo scelto',
      description: 'Se presente, prevale su quello previsto',
      icon: 'IconCurrencyEuro',
      universalSettings: { format: 'full', decimals: 2 },
      defaultValue: { amountMicros: null, currencyCode: "'EUR'" }
    },
    {
      universalIdentifier: BUDGET_LINE_SOURCE_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'source',
      label: 'Fonte',
      icon: 'IconLink'
    },
    {
      universalIdentifier: BUDGET_LINE_SOURCE_KEY_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'sourceKey',
      label: 'Chiave di origine',
      icon: 'IconKey',
      isUIEditable: false
    }
  ]
});
