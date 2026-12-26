import {
  EVENT_PROJECT_EVENT_DATE_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_PROJECT_EVENT_TYPE_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_PROJECT_EXPECTED_GUESTS_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_PROJECT_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_PROJECT_SOURCE_KEY_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_PROJECT_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_PROJECT_UNIVERSAL_IDENTIFIER
} from 'src/constants/event-project';
import { defineObject, FieldType } from 'twenty-sdk/define';

export default defineObject({
  universalIdentifier: EVENT_PROJECT_UNIVERSAL_IDENTIFIER,
  nameSingular: 'eventProject',
  namePlural: 'eventProjects',
  labelSingular: 'Evento',
  labelPlural: 'Eventi',
  description: 'Un evento da organizzare, anche senza committente.',
  icon: 'IconCalendarEvent',
  labelIdentifierFieldMetadataUniversalIdentifier: EVENT_PROJECT_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  fields: [
    {
      universalIdentifier: EVENT_PROJECT_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'name',
      label: 'Nome',
      icon: 'IconAbc'
    },
    {
      universalIdentifier: EVENT_PROJECT_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.SELECT,
      name: 'status',
      label: 'Stato',
      icon: 'IconProgress',
      options: [
        { value: 'DRAFT', label: 'Bozza', color: 'gray', position: 0 },
        { value: 'CONFIRMED', label: 'Confermato', color: 'blue', position: 1 },
        { value: 'COMPLETED', label: 'Concluso', color: 'green', position: 2 },
        { value: 'CANCELLED', label: 'Annullato', color: 'orange', position: 3 }
      ],
      defaultValue: "'DRAFT'"
    },
    {
      universalIdentifier: EVENT_PROJECT_EVENT_DATE_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.DATE,
      name: 'eventDate',
      label: 'Data',
      description: 'Per spostare anche le attività usa il comando «Sposta evento»',
      icon: 'IconCalendar'
    },
    {
      universalIdentifier: EVENT_PROJECT_EXPECTED_GUESTS_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.NUMBER,
      name: 'expectedGuests',
      label: 'Ospiti previsti',
      icon: 'IconUsers'
    },
    {
      universalIdentifier: EVENT_PROJECT_EVENT_TYPE_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'eventType',
      label: 'Tipo di evento',
      icon: 'IconCategory'
    },
    {
      universalIdentifier: EVENT_PROJECT_SOURCE_KEY_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'sourceKey',
      label: 'Chiave di origine',
      description: 'Impedisce di creare due volte lo stesso evento',
      icon: 'IconKey',
      isUIEditable: false
    }
  ]
});
