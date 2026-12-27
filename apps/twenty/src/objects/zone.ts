import {
  ZONE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  ZONE_NOTES_FIELD_UNIVERSAL_IDENTIFIER,
  ZONE_UNIVERSAL_IDENTIFIER
} from 'src/constants/zone';
import { defineObject, FieldType } from 'twenty-sdk/define';

export default defineObject({
  universalIdentifier: ZONE_UNIVERSAL_IDENTIFIER,
  nameSingular: 'zone',
  namePlural: 'zones',
  labelSingular: 'Zona',
  labelPlural: 'Zone',
  description: 'Una zona in cui cerchiamo sedi e fornitori.',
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
    }
  ]
});
