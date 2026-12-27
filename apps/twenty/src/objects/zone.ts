import {
  ZONE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  ZONE_NOTES_FIELD_UNIVERSAL_IDENTIFIER,
  ZONE_UNIVERSAL_IDENTIFIER,
  ZONE_PROVINCE_FIELD_UNIVERSAL_IDENTIFIER,
  ZONE_PROVINCE_CODE_FIELD_UNIVERSAL_IDENTIFIER,
  ZONE_REGION_FIELD_UNIVERSAL_IDENTIFIER,
  ZONE_SOURCE_KEY_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/zone';
import { defineObject, FieldType } from 'twenty-sdk/define';

export default defineObject({
  universalIdentifier: ZONE_UNIVERSAL_IDENTIFIER,
  nameSingular: 'zone',
  namePlural: 'zones',
  labelSingular: 'Zona',
  labelPlural: 'Zone',
  description: 'Una zona coperta da sedi, fornitori, aziende e persone.',
  icon: 'IconMapPin',
  labelIdentifierFieldMetadataUniversalIdentifier: ZONE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  fields: [
    {
      universalIdentifier: ZONE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'name',
      label: 'Nome',
      icon: 'IconAbc'
    },
    {
      universalIdentifier: ZONE_NOTES_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'notes',
      label: 'Descrizione',
      description: 'Che cosa comprende e che cosa cerchiamo qui',
      icon: 'IconFileText',
      universalSettings: { displayedMaxRows: 5 }
    },
    {
      universalIdentifier: ZONE_PROVINCE_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'province',
      label: 'Provincia',
      icon: 'IconMap'
    },
    {
      universalIdentifier: ZONE_PROVINCE_CODE_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'provinceCode',
      label: 'Sigla',
      icon: 'IconHash'
    },
    {
      universalIdentifier: ZONE_REGION_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'region',
      label: 'Regione',
      icon: 'IconMap2'
    },
    {
      universalIdentifier: ZONE_SOURCE_KEY_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'sourceKey',
      label: 'Chiave di origine',
      description: 'Impedisce di aggiungere due volte la stessa zona',
      icon: 'IconKey',
      isUIEditable: false
    }
  ]
});
