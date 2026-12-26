import {
  EVENT_TEMPLATE_DESCRIPTION_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_TEMPLATE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_TEMPLATE_UNIVERSAL_IDENTIFIER
} from 'src/constants/event-template';
import { defineObject, FieldType } from 'twenty-sdk/define';

export default defineObject({
  universalIdentifier: EVENT_TEMPLATE_UNIVERSAL_IDENTIFIER,
  nameSingular: 'eventTemplate',
  namePlural: 'eventTemplates',
  labelSingular: 'Modello di evento',
  labelPlural: 'Modelli di evento',
  description: 'Le attività e le voci di budget con cui parte un tipo di evento.',
  icon: 'IconTemplate',
  labelIdentifierFieldMetadataUniversalIdentifier: EVENT_TEMPLATE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  fields: [
    {
      universalIdentifier: EVENT_TEMPLATE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'name',
      label: 'Nome',
      icon: 'IconAbc'
    },
    {
      universalIdentifier: EVENT_TEMPLATE_DESCRIPTION_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'description',
      label: 'Descrizione',
      icon: 'IconFileText',
      universalSettings: { displayedMaxRows: 5 }
    }
  ]
});
