import {
  SERVICE_CATEGORY_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  SERVICE_CATEGORY_NOTES_FIELD_UNIVERSAL_IDENTIFIER,
  SERVICE_CATEGORY_UNIVERSAL_IDENTIFIER
} from 'src/constants/service-category';
import { defineObject, FieldType } from 'twenty-sdk/define';

export default defineObject({
  universalIdentifier: SERVICE_CATEGORY_UNIVERSAL_IDENTIFIER,
  nameSingular: 'serviceCategory',
  namePlural: 'serviceCategories',
  labelSingular: 'Categoria di servizio',
  labelPlural: 'Categorie di servizio',
  description: 'Un tipo di servizio, come catering per la cena o fiori.',
  icon: 'IconCategory',
  labelIdentifierFieldMetadataUniversalIdentifier: SERVICE_CATEGORY_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  fields: [
    {
      universalIdentifier: SERVICE_CATEGORY_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'name',
      label: 'Nome',
      icon: 'IconAbc'
    },
    {
      universalIdentifier: SERVICE_CATEGORY_NOTES_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'notes',
      label: 'Descrizione',
      description: 'Che cosa comprende e che cosa chiedere a chi lo offre',
      icon: 'IconFileText',
      universalSettings: { displayedMaxRows: 5 }
    }
  ]
});
