import {
  EVENT_PROJECT_EVENT_REQUESTS_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_PROJECT_UNIVERSAL_IDENTIFIER
} from 'src/constants/event-project';
import {
  EVENT_REQUEST_ENDS_ON_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_EVENT_PROJECT_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_HOST_VENUE_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_PROPOSED_PRICE_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_RATING_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_REFUSAL_REASON_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_REPLY_BY_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_STARTS_ON_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_SUPPLIER_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_TO_IMPROVE_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_VENUE_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_WENT_WELL_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/event-request';
import {
  SUPPLIER_EVENT_REQUESTS_FIELD_UNIVERSAL_IDENTIFIER,
  SUPPLIER_UNIVERSAL_IDENTIFIER
} from 'src/constants/supplier';
import {
  VENUE_EVENT_REQUESTS_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_HOSTED_REQUESTS_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_UNIVERSAL_IDENTIFIER
} from 'src/constants/venue';
import { defineObject, FieldType, OnDeleteAction, RelationType } from 'twenty-sdk/define';

export default defineObject({
  universalIdentifier: EVENT_REQUEST_UNIVERSAL_IDENTIFIER,
  nameSingular: 'eventRequest',
  namePlural: 'eventRequests',
  labelSingular: 'Richiesta',
  labelPlural: 'Richieste',
  description: 'Che cosa chiediamo a una sede o a un fornitore per un evento, e com’è andata.',
  icon: 'IconMessageQuestion',
  labelIdentifierFieldMetadataUniversalIdentifier: EVENT_REQUEST_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  fields: [
    {
      universalIdentifier: EVENT_REQUEST_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'name',
      label: 'Nome',
      icon: 'IconAbc'
    },
    {
      universalIdentifier: EVENT_REQUEST_EVENT_PROJECT_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.RELATION,
      name: 'eventProject',
      label: 'Evento',
      icon: 'IconCalendarEvent',
      relationTargetObjectMetadataUniversalIdentifier: EVENT_PROJECT_UNIVERSAL_IDENTIFIER,
      relationTargetFieldMetadataUniversalIdentifier:
        EVENT_PROJECT_EVENT_REQUESTS_FIELD_UNIVERSAL_IDENTIFIER,
      universalSettings: {
        relationType: RelationType.MANY_TO_ONE,
        onDelete: OnDeleteAction.CASCADE,
        joinColumnName: 'eventProjectId'
      }
    },
    {
      universalIdentifier: EVENT_REQUEST_VENUE_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.RELATION,
      name: 'venue',
      label: 'Sede richiesta',
      description: 'Solo quando chiediamo la sede stessa',
      icon: 'IconBuildingCastle',
      relationTargetObjectMetadataUniversalIdentifier: VENUE_UNIVERSAL_IDENTIFIER,
      relationTargetFieldMetadataUniversalIdentifier:
        VENUE_EVENT_REQUESTS_FIELD_UNIVERSAL_IDENTIFIER,
      universalSettings: {
        relationType: RelationType.MANY_TO_ONE,
        onDelete: OnDeleteAction.SET_NULL,
        joinColumnName: 'venueId'
      }
    },
    {
      universalIdentifier: EVENT_REQUEST_SUPPLIER_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.RELATION,
      name: 'supplier',
      label: 'Fornitore richiesto',
      icon: 'IconTruckDelivery',
      relationTargetObjectMetadataUniversalIdentifier: SUPPLIER_UNIVERSAL_IDENTIFIER,
      relationTargetFieldMetadataUniversalIdentifier:
        SUPPLIER_EVENT_REQUESTS_FIELD_UNIVERSAL_IDENTIFIER,
      universalSettings: {
        relationType: RelationType.MANY_TO_ONE,
        onDelete: OnDeleteAction.SET_NULL,
        joinColumnName: 'supplierId'
      }
    },
    {
      universalIdentifier: EVENT_REQUEST_HOST_VENUE_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.RELATION,
      name: 'hostVenue',
      label: 'Sede del servizio',
      description: 'Dove lavora il fornitore: resta nella storia di quella sede',
      icon: 'IconMapPin',
      relationTargetObjectMetadataUniversalIdentifier: VENUE_UNIVERSAL_IDENTIFIER,
      relationTargetFieldMetadataUniversalIdentifier:
        VENUE_HOSTED_REQUESTS_FIELD_UNIVERSAL_IDENTIFIER,
      universalSettings: {
        relationType: RelationType.MANY_TO_ONE,
        onDelete: OnDeleteAction.SET_NULL,
        joinColumnName: 'hostVenueId'
      }
    },
    {
      universalIdentifier: EVENT_REQUEST_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.SELECT,
      name: 'status',
      label: 'Stato',
      icon: 'IconProgress',
      options: [
        { value: 'TO_ASK', label: 'Da chiedere', color: 'gray', position: 0 },
        { value: 'SENT', label: 'Richiesta inviata', color: 'blue', position: 1 },
        { value: 'NEGOTIATING', label: 'In trattativa', color: 'orange', position: 2 },
        { value: 'CONFIRMED', label: 'Confermata', color: 'green', position: 3 },
        { value: 'DECLINED', label: 'Rifiutata', color: 'red', position: 4 },
        { value: 'DISCARDED', label: 'Scartata da noi', color: 'purple', position: 5 }
      ],
      defaultValue: "'TO_ASK'"
    },
    {
      universalIdentifier: EVENT_REQUEST_STARTS_ON_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.DATE,
      name: 'startsOn',
      label: 'Dal',
      icon: 'IconCalendar'
    },
    {
      universalIdentifier: EVENT_REQUEST_ENDS_ON_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.DATE,
      name: 'endsOn',
      label: 'Al',
      icon: 'IconCalendar'
    },
    {
      universalIdentifier: EVENT_REQUEST_REPLY_BY_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.DATE,
      name: 'replyBy',
      label: 'Risposta entro',
      icon: 'IconCalendarDue'
    },
    {
      universalIdentifier: EVENT_REQUEST_PROPOSED_PRICE_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.CURRENCY,
      name: 'proposedPrice',
      label: 'Prezzo proposto',
      icon: 'IconCurrencyEuro',
      universalSettings: { format: 'full', decimals: 2 },
      defaultValue: { amountMicros: null, currencyCode: "'EUR'" }
    },
    {
      universalIdentifier: EVENT_REQUEST_REFUSAL_REASON_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'refusalReason',
      label: 'Motivo del no',
      icon: 'IconMessageX',
      universalSettings: { displayedMaxRows: 5 }
    },
    {
      universalIdentifier: EVENT_REQUEST_RATING_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.RATING,
      name: 'rating',
      label: 'Valutazione',
      description: 'Com’è andata, a evento concluso',
      icon: 'IconStar',
      // Unlike a list of choices, a rating needs the identifier of each option.
      options: [
        { id: 'bc20fa7c-fbb7-4b60-a35e-aa196fd73eb5', value: 'RATING_1', label: '1', position: 0 },
        { id: 'c8b85821-cec5-4f80-b61f-cd9d9940418e', value: 'RATING_2', label: '2', position: 1 },
        { id: 'ae775227-2d13-4467-99fe-3b009ec62511', value: 'RATING_3', label: '3', position: 2 },
        { id: '49d9da5d-4826-4cb4-971f-1517ae87f64b', value: 'RATING_4', label: '4', position: 3 },
        { id: 'a87550d5-a4ad-4086-b690-2a47d6e4f2a3', value: 'RATING_5', label: '5', position: 4 }
      ]
    },
    {
      universalIdentifier: EVENT_REQUEST_WENT_WELL_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'wentWell',
      label: 'Che cosa è andato bene',
      icon: 'IconThumbUp',
      universalSettings: { displayedMaxRows: 5 }
    },
    {
      universalIdentifier: EVENT_REQUEST_TO_IMPROVE_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'toImprove',
      label: 'Che cosa migliorare',
      icon: 'IconBulb',
      universalSettings: { displayedMaxRows: 5 }
    }
  ]
});
