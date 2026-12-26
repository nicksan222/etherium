import {
  EVENT_TEMPLATE_ITEMS_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_TEMPLATE_UNIVERSAL_IDENTIFIER
} from 'src/constants/event-template';
import {
  TEMPLATE_ITEM_DEPENDS_ON_KEY_FIELD_UNIVERSAL_IDENTIFIER,
  TEMPLATE_ITEM_DUE_OFFSET_DAYS_FIELD_UNIVERSAL_IDENTIFIER,
  TEMPLATE_ITEM_KEY_FIELD_UNIVERSAL_IDENTIFIER,
  TEMPLATE_ITEM_KIND_FIELD_UNIVERSAL_IDENTIFIER,
  TEMPLATE_ITEM_SORT_ORDER_FIELD_UNIVERSAL_IDENTIFIER,
  TEMPLATE_ITEM_TEMPLATE_FIELD_UNIVERSAL_IDENTIFIER,
  TEMPLATE_ITEM_TITLE_FIELD_UNIVERSAL_IDENTIFIER,
  TEMPLATE_ITEM_UNIVERSAL_IDENTIFIER
} from 'src/constants/template-item';
import { defineObject, FieldType, OnDeleteAction, RelationType } from 'twenty-sdk/define';

export default defineObject({
  universalIdentifier: TEMPLATE_ITEM_UNIVERSAL_IDENTIFIER,
  nameSingular: 'templateItem',
  namePlural: 'templateItems',
  labelSingular: 'Voce del modello',
  labelPlural: 'Voci dei modelli',
  description: 'Un’attività o una voce di budget che il modello crea.',
  icon: 'IconListDetails',
  labelIdentifierFieldMetadataUniversalIdentifier: TEMPLATE_ITEM_TITLE_FIELD_UNIVERSAL_IDENTIFIER,
  fields: [
    {
      universalIdentifier: TEMPLATE_ITEM_TITLE_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'title',
      label: 'Titolo',
      icon: 'IconAbc'
    },
    {
      universalIdentifier: TEMPLATE_ITEM_TEMPLATE_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.RELATION,
      name: 'template',
      label: 'Modello',
      icon: 'IconTemplate',
      relationTargetObjectMetadataUniversalIdentifier: EVENT_TEMPLATE_UNIVERSAL_IDENTIFIER,
      relationTargetFieldMetadataUniversalIdentifier:
        EVENT_TEMPLATE_ITEMS_FIELD_UNIVERSAL_IDENTIFIER,
      universalSettings: {
        relationType: RelationType.MANY_TO_ONE,
        onDelete: OnDeleteAction.CASCADE,
        joinColumnName: 'templateId'
      }
    },
    {
      universalIdentifier: TEMPLATE_ITEM_SORT_ORDER_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.NUMBER,
      name: 'sortOrder',
      label: 'Ordine',
      icon: 'IconSortAscending'
    },
    {
      universalIdentifier: TEMPLATE_ITEM_KIND_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.SELECT,
      name: 'kind',
      label: 'Tipo',
      icon: 'IconCategory',
      options: [
        { value: 'TASK', label: 'Attività', color: 'gray', position: 0 },
        { value: 'BUDGET_LINE', label: 'Voce di budget', color: 'blue', position: 1 }
      ],
      defaultValue: "'TASK'"
    },
    {
      universalIdentifier: TEMPLATE_ITEM_KEY_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'key',
      label: 'Chiave',
      description: 'Un nome breve che non cambia, come «catering»',
      icon: 'IconKey'
    },
    {
      universalIdentifier: TEMPLATE_ITEM_DUE_OFFSET_DAYS_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.NUMBER,
      name: 'dueOffsetDays',
      label: 'Giorni dalla data dell’evento',
      description: 'Negativo se prima dell’evento',
      icon: 'IconCalendarTime',
      defaultValue: 0
    },
    {
      universalIdentifier: TEMPLATE_ITEM_DEPENDS_ON_KEY_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'dependsOnKey',
      label: 'Dipende dalla chiave',
      icon: 'IconArrowsSplit'
    }
  ]
});
