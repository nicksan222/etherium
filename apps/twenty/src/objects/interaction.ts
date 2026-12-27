import {
  EVENT_REQUEST_INTERACTIONS_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_UNIVERSAL_IDENTIFIER
} from 'src/constants/event-request';
import {
  INTERACTION_CHANNEL_FIELD_UNIVERSAL_IDENTIFIER,
  INTERACTION_DIRECTION_FIELD_UNIVERSAL_IDENTIFIER,
  INTERACTION_EVENT_REQUEST_FIELD_UNIVERSAL_IDENTIFIER,
  INTERACTION_FOLLOW_UP_ON_FIELD_UNIVERSAL_IDENTIFIER,
  INTERACTION_HAPPENED_AT_FIELD_UNIVERSAL_IDENTIFIER,
  INTERACTION_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  INTERACTION_OUTCOME_FIELD_UNIVERSAL_IDENTIFIER,
  INTERACTION_PERSON_FIELD_UNIVERSAL_IDENTIFIER,
  INTERACTION_SOURCE_KEY_FIELD_UNIVERSAL_IDENTIFIER,
  INTERACTION_SUMMARY_FIELD_UNIVERSAL_IDENTIFIER,
  INTERACTION_SUPPLIER_FIELD_UNIVERSAL_IDENTIFIER,
  INTERACTION_UNIVERSAL_IDENTIFIER,
  INTERACTION_VENUE_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/interaction';
import { PERSON_INTERACTIONS_FIELD_UNIVERSAL_IDENTIFIER } from 'src/constants/person';
import {
  SUPPLIER_INTERACTIONS_FIELD_UNIVERSAL_IDENTIFIER,
  SUPPLIER_UNIVERSAL_IDENTIFIER
} from 'src/constants/supplier';
import {
  VENUE_INTERACTIONS_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_UNIVERSAL_IDENTIFIER
} from 'src/constants/venue';
import {
  defineObject,
  FieldType,
  OnDeleteAction,
  RelationType,
  STANDARD_OBJECT
} from 'twenty-sdk/define';

export default defineObject({
  universalIdentifier: INTERACTION_UNIVERSAL_IDENTIFIER,
  nameSingular: 'interaction',
  namePlural: 'interactions',
  labelSingular: 'Interazione',
  labelPlural: 'Interazioni',
  description: 'Un contatto con una sede o un fornitore: chi, quando, come e con quale esito.',
  icon: 'IconMessages',
  labelIdentifierFieldMetadataUniversalIdentifier: INTERACTION_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  fields: [
    {
      universalIdentifier: INTERACTION_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'name',
      label: 'Oggetto',
      icon: 'IconAbc'
    },
    {
      universalIdentifier: INTERACTION_HAPPENED_AT_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.DATE_TIME,
      name: 'happenedAt',
      label: 'Quando',
      icon: 'IconClock'
    },
    {
      universalIdentifier: INTERACTION_CHANNEL_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.SELECT,
      name: 'channel',
      label: 'Canale',
      icon: 'IconBroadcast',
      options: [
        { value: 'EMAIL', label: 'Email', color: 'gray', position: 0 },
        { value: 'PHONE', label: 'Telefono', color: 'blue', position: 1 },
        { value: 'MESSAGE', label: 'Messaggio', color: 'orange', position: 2 },
        { value: 'MEETING', label: 'Incontro', color: 'green', position: 3 },
        { value: 'VISIT', label: 'Sopralluogo', color: 'red', position: 4 },
        { value: 'WEB_FORM', label: 'Modulo web', color: 'purple', position: 5 }
      ]
    },
    {
      universalIdentifier: INTERACTION_DIRECTION_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.SELECT,
      name: 'direction',
      label: 'Direzione',
      icon: 'IconArrowsExchange',
      options: [
        { value: 'OUTBOUND', label: 'Da noi', color: 'gray', position: 0 },
        { value: 'INBOUND', label: 'Verso di noi', color: 'blue', position: 1 }
      ]
    },
    {
      universalIdentifier: INTERACTION_OUTCOME_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.SELECT,
      name: 'outcome',
      label: 'Esito',
      icon: 'IconFlag',
      options: [
        { value: 'NO_REPLY', label: 'Nessuna risposta', color: 'gray', position: 0 },
        { value: 'WAITING', label: 'In attesa', color: 'blue', position: 1 },
        { value: 'TO_CLARIFY', label: 'Da chiarire', color: 'orange', position: 2 },
        { value: 'POSITIVE', label: 'Positivo', color: 'green', position: 3 },
        { value: 'NEGATIVE', label: 'Negativo', color: 'red', position: 4 }
      ]
    },
    {
      universalIdentifier: INTERACTION_SUMMARY_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'summary',
      label: 'Riassunto',
      icon: 'IconFileText',
      universalSettings: { displayedMaxRows: 5 }
    },
    {
      universalIdentifier: INTERACTION_FOLLOW_UP_ON_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.DATE,
      name: 'followUpOn',
      label: 'Ricontattare il',
      icon: 'IconCalendarDue'
    },
    {
      universalIdentifier: INTERACTION_EVENT_REQUEST_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.RELATION,
      name: 'eventRequest',
      label: 'Richiesta',
      description: 'Aggiunge da sola la sede o il fornitore, se mancano',
      icon: 'IconMessageQuestion',
      relationTargetObjectMetadataUniversalIdentifier: EVENT_REQUEST_UNIVERSAL_IDENTIFIER,
      relationTargetFieldMetadataUniversalIdentifier:
        EVENT_REQUEST_INTERACTIONS_FIELD_UNIVERSAL_IDENTIFIER,
      universalSettings: {
        relationType: RelationType.MANY_TO_ONE,
        onDelete: OnDeleteAction.SET_NULL,
        joinColumnName: 'eventRequestId'
      }
    },
    {
      universalIdentifier: INTERACTION_VENUE_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.RELATION,
      name: 'venue',
      label: 'Sede',
      icon: 'IconBuildingCastle',
      relationTargetObjectMetadataUniversalIdentifier: VENUE_UNIVERSAL_IDENTIFIER,
      relationTargetFieldMetadataUniversalIdentifier: VENUE_INTERACTIONS_FIELD_UNIVERSAL_IDENTIFIER,
      universalSettings: {
        relationType: RelationType.MANY_TO_ONE,
        onDelete: OnDeleteAction.SET_NULL,
        joinColumnName: 'venueId'
      }
    },
    {
      universalIdentifier: INTERACTION_SUPPLIER_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.RELATION,
      name: 'supplier',
      label: 'Fornitore',
      icon: 'IconTruckDelivery',
      relationTargetObjectMetadataUniversalIdentifier: SUPPLIER_UNIVERSAL_IDENTIFIER,
      relationTargetFieldMetadataUniversalIdentifier:
        SUPPLIER_INTERACTIONS_FIELD_UNIVERSAL_IDENTIFIER,
      universalSettings: {
        relationType: RelationType.MANY_TO_ONE,
        onDelete: OnDeleteAction.SET_NULL,
        joinColumnName: 'supplierId'
      }
    },
    {
      universalIdentifier: INTERACTION_PERSON_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.RELATION,
      name: 'person',
      label: 'Persona contattata',
      icon: 'IconUser',
      relationTargetObjectMetadataUniversalIdentifier: STANDARD_OBJECT.person.universalIdentifier,
      relationTargetFieldMetadataUniversalIdentifier:
        PERSON_INTERACTIONS_FIELD_UNIVERSAL_IDENTIFIER,
      universalSettings: {
        relationType: RelationType.MANY_TO_ONE,
        onDelete: OnDeleteAction.SET_NULL,
        joinColumnName: 'personId'
      }
    },
    {
      universalIdentifier: INTERACTION_SOURCE_KEY_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'sourceKey',
      label: 'Chiave di origine',
      description: 'Impedisce di registrare due volte lo stesso messaggio',
      icon: 'IconKey',
      isUIEditable: false
    }
  ]
});
