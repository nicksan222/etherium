import { CONTACT_STATUS_OPTIONS } from 'src/constants/contact-status';
import {
  FOUND_VENUE_UNIVERSAL_IDENTIFIER,
  FOUND_VENUE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  FOUND_VENUE_VENUE_SEARCH_FIELD_UNIVERSAL_IDENTIFIER,
  FOUND_VENUE_RATING_FIELD_UNIVERSAL_IDENTIFIER,
  FOUND_VENUE_STATE_FIELD_UNIVERSAL_IDENTIFIER,
  FOUND_VENUE_MUNICIPALITY_FIELD_UNIVERSAL_IDENTIFIER,
  FOUND_VENUE_CAPACITY_FIELD_UNIVERSAL_IDENTIFIER,
  FOUND_VENUE_SOURCE_URL_FIELD_UNIVERSAL_IDENTIFIER,
  FOUND_VENUE_IS_SOURCE_CHECKED_FIELD_UNIVERSAL_IDENTIFIER,
  FOUND_VENUE_DESCRIPTION_FIELD_UNIVERSAL_IDENTIFIER,
  FOUND_VENUE_ADDRESS_FIELD_UNIVERSAL_IDENTIFIER,
  FOUND_VENUE_CAPACITY_SOURCE_URL_FIELD_UNIVERSAL_IDENTIFIER,
  FOUND_VENUE_VENUE_FIELD_UNIVERSAL_IDENTIFIER,
  FOUND_VENUE_CONTACT_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
  FOUND_VENUE_ZONE_FIELD_UNIVERSAL_IDENTIFIER,
  FOUND_VENUE_EMAIL_FIELD_UNIVERSAL_IDENTIFIER,
  FOUND_VENUE_PHONE_FIELD_UNIVERSAL_IDENTIFIER,
  FOUND_VENUE_CONTACT_SOURCE_URL_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/found-venue';
import {
  VENUE_UNIVERSAL_IDENTIFIER,
  VENUE_FOUND_VENUES_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/venue';
import {
  VENUE_SEARCH_UNIVERSAL_IDENTIFIER,
  VENUE_SEARCH_FOUND_VENUES_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/venue-search';
import {
  ZONE_FOUND_VENUES_FIELD_UNIVERSAL_IDENTIFIER,
  ZONE_UNIVERSAL_IDENTIFIER
} from 'src/constants/zone';
import { defineObject, FieldType, OnDeleteAction, RelationType } from 'twenty-sdk/define';

export default defineObject({
  universalIdentifier: FOUND_VENUE_UNIVERSAL_IDENTIFIER,
  nameSingular: 'foundVenue',
  namePlural: 'foundVenues',
  labelSingular: 'Sede trovata',
  labelPlural: 'Sedi trovate',
  description: 'Una sede trovata sul web. Se la fonte la conferma si aggiunge da sola alle nostre.',
  icon: 'IconMapSearch',
  isUICreatable: false,
  labelIdentifierFieldMetadataUniversalIdentifier: FOUND_VENUE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  fields: [
    {
      universalIdentifier: FOUND_VENUE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'name',
      label: 'Nome',
      icon: 'IconAbc',
      isUIEditable: false
    },
    {
      universalIdentifier: FOUND_VENUE_VENUE_SEARCH_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.RELATION,
      name: 'venueSearch',
      label: 'Ricerca',
      icon: 'IconWorldSearch',
      relationTargetObjectMetadataUniversalIdentifier: VENUE_SEARCH_UNIVERSAL_IDENTIFIER,
      relationTargetFieldMetadataUniversalIdentifier:
        VENUE_SEARCH_FOUND_VENUES_FIELD_UNIVERSAL_IDENTIFIER,
      universalSettings: {
        relationType: RelationType.MANY_TO_ONE,
        onDelete: OnDeleteAction.CASCADE,
        joinColumnName: 'venueSearchId'
      },
      isUIEditable: false
    },
    {
      universalIdentifier: FOUND_VENUE_RATING_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.SELECT,
      name: 'rating',
      label: 'Valutazione',
      icon: 'IconStars',
      options: [
        { value: 'GOOD', label: 'Molto adatta', color: 'green', position: 0 },
        { value: 'TO_CHECK', label: 'Da verificare', color: 'orange', position: 1 },
        { value: 'POOR', label: 'Poco adatta', color: 'gray', position: 2 }
      ],
      defaultValue: "'TO_CHECK'",
      isUIEditable: false
    },
    {
      universalIdentifier: FOUND_VENUE_STATE_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.SELECT,
      name: 'state',
      label: 'Stato',
      icon: 'IconProgress',
      options: [
        { value: 'NEW', label: 'Nuova', color: 'blue', position: 0 },
        { value: 'MAYBE_KNOWN', label: 'Forse già presente', color: 'orange', position: 1 },
        { value: 'KNOWN', label: 'Già presente', color: 'purple', position: 2 },
        { value: 'ADDED', label: 'Aggiunta', color: 'green', position: 3 },
        { value: 'DISCARDED', label: 'Scartata', color: 'gray', position: 4 }
      ],
      defaultValue: "'NEW'",
      isUIEditable: false
    },
    {
      universalIdentifier: FOUND_VENUE_MUNICIPALITY_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'municipality',
      label: 'Comune',
      icon: 'IconBuildingCommunity',
      description: 'Se manca, scrivilo prima di aggiungere la sede'
    },
    {
      universalIdentifier: FOUND_VENUE_CAPACITY_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.NUMBER,
      name: 'capacity',
      label: 'Capienza dichiarata',
      icon: 'IconUsers',
      description: 'Quanto dice la fonte: non è una capienza verificata',
      isUIEditable: false
    },
    {
      universalIdentifier: FOUND_VENUE_SOURCE_URL_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.LINKS,
      name: 'sourceUrl',
      label: 'Fonte',
      icon: 'IconLink',
      isUIEditable: false
    },
    {
      universalIdentifier: FOUND_VENUE_IS_SOURCE_CHECKED_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.BOOLEAN,
      name: 'isSourceChecked',
      label: 'Fonte controllata',
      icon: 'IconCheck',
      description: 'La pagina si apre e nomina la sede',
      defaultValue: false,
      isUIEditable: false
    },
    {
      universalIdentifier: FOUND_VENUE_DESCRIPTION_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'description',
      label: 'Descrizione',
      icon: 'IconFileText',
      universalSettings: { displayedMaxRows: 5 },
      isUIEditable: false
    },
    {
      universalIdentifier: FOUND_VENUE_ADDRESS_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'streetAddress',
      label: 'Indirizzo',
      icon: 'IconMap'
    },
    {
      universalIdentifier: FOUND_VENUE_CAPACITY_SOURCE_URL_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.LINKS,
      name: 'capacitySourceUrl',
      label: 'Fonte della capienza',
      icon: 'IconLink',
      isUIEditable: false
    },
    {
      universalIdentifier: FOUND_VENUE_VENUE_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.RELATION,
      name: 'venue',
      label: 'Sede nostra',
      icon: 'IconBuildingCastle',
      relationTargetObjectMetadataUniversalIdentifier: VENUE_UNIVERSAL_IDENTIFIER,
      relationTargetFieldMetadataUniversalIdentifier: VENUE_FOUND_VENUES_FIELD_UNIVERSAL_IDENTIFIER,
      universalSettings: {
        relationType: RelationType.MANY_TO_ONE,
        onDelete: OnDeleteAction.SET_NULL,
        joinColumnName: 'venueId'
      },
      isUIEditable: false
    },
    {
      universalIdentifier: FOUND_VENUE_CONTACT_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.SELECT,
      name: 'contactStatus',
      label: 'Contatto',
      icon: 'IconAddressBook',
      description: 'Il rapporto con la sede nostra al momento della ricerca',
      options: CONTACT_STATUS_OPTIONS,
      isUIEditable: false
    },
    {
      universalIdentifier: FOUND_VENUE_ZONE_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.RELATION,
      name: 'zone',
      label: 'Zona stimata',
      icon: 'IconMapPin',
      description: 'Se è sbagliata, correggila prima di aggiungere la sede',
      relationTargetObjectMetadataUniversalIdentifier: ZONE_UNIVERSAL_IDENTIFIER,
      relationTargetFieldMetadataUniversalIdentifier: ZONE_FOUND_VENUES_FIELD_UNIVERSAL_IDENTIFIER,
      universalSettings: {
        relationType: RelationType.MANY_TO_ONE,
        onDelete: OnDeleteAction.SET_NULL,
        joinColumnName: 'zoneId'
      }
    },
    {
      universalIdentifier: FOUND_VENUE_EMAIL_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'email',
      label: 'Email',
      icon: 'IconMail',
      isUIEditable: false
    },
    {
      universalIdentifier: FOUND_VENUE_PHONE_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'phone',
      label: 'Telefono',
      icon: 'IconPhone',
      isUIEditable: false
    },
    {
      universalIdentifier: FOUND_VENUE_CONTACT_SOURCE_URL_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.LINKS,
      name: 'contactSourceUrl',
      label: 'Fonte dei contatti',
      icon: 'IconLink',
      isUIEditable: false
    }
  ]
});
