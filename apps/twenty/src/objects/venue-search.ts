import {
  VENUE_SEARCH_UNIVERSAL_IDENTIFIER,
  VENUE_SEARCH_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_SEARCH_ZONE_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_SEARCH_REQUEST_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_SEARCH_PEOPLE_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_SEARCH_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_SEARCH_STARTED_AT_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_SEARCH_NOTE_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/venue-search';
import {
  ZONE_UNIVERSAL_IDENTIFIER,
  ZONE_VENUE_SEARCHES_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/zone';
import { defineObject, FieldType, OnDeleteAction, RelationType } from 'twenty-sdk/define';

export default defineObject({
  universalIdentifier: VENUE_SEARCH_UNIVERSAL_IDENTIFIER,
  nameSingular: 'venueSearch',
  namePlural: 'venueSearches',
  labelSingular: 'Ricerca sedi',
  labelPlural: 'Ricerche sedi',
  description: 'Una ricerca di sedi sul web per una zona, con ciò che ha trovato.',
  icon: 'IconWorldSearch',
  isUICreatable: false,
  labelIdentifierFieldMetadataUniversalIdentifier: VENUE_SEARCH_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  fields: [
    {
      universalIdentifier: VENUE_SEARCH_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'name',
      label: 'Nome',
      icon: 'IconAbc'
    },
    {
      universalIdentifier: VENUE_SEARCH_ZONE_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.RELATION,
      name: 'zone',
      label: 'Zona',
      icon: 'IconMapPin',
      relationTargetObjectMetadataUniversalIdentifier: ZONE_UNIVERSAL_IDENTIFIER,
      relationTargetFieldMetadataUniversalIdentifier:
        ZONE_VENUE_SEARCHES_FIELD_UNIVERSAL_IDENTIFIER,
      universalSettings: {
        relationType: RelationType.MANY_TO_ONE,
        onDelete: OnDeleteAction.CASCADE,
        joinColumnName: 'zoneId'
      },
      isUIEditable: false
    },
    {
      universalIdentifier: VENUE_SEARCH_REQUEST_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'request',
      label: 'Che cosa cerchiamo',
      icon: 'IconFileText',
      universalSettings: { displayedMaxRows: 5 },
      isUIEditable: false
    },
    {
      universalIdentifier: VENUE_SEARCH_PEOPLE_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.NUMBER,
      name: 'people',
      label: 'Persone',
      icon: 'IconUsers',
      isUIEditable: false
    },
    {
      universalIdentifier: VENUE_SEARCH_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.SELECT,
      name: 'status',
      label: 'Stato',
      icon: 'IconProgress',
      options: [
        { value: 'RUNNING', label: 'In corso', color: 'blue', position: 0 },
        { value: 'DONE', label: 'Conclusa', color: 'green', position: 1 },
        { value: 'FAILED', label: 'Non riuscita', color: 'red', position: 2 }
      ],
      defaultValue: "'RUNNING'",
      isUIEditable: false
    },
    {
      universalIdentifier: VENUE_SEARCH_STARTED_AT_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.DATE_TIME,
      name: 'startedAt',
      label: 'Avviata il',
      icon: 'IconClock',
      isUIEditable: false
    },
    {
      universalIdentifier: VENUE_SEARCH_NOTE_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'note',
      label: 'Nota',
      icon: 'IconInfoCircle',
      description: 'Perché non è riuscita, o che cosa manca al risultato',
      isUIEditable: false
    }
  ]
});
