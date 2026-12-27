import {
  SERVICE_CATEGORY_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
  SERVICE_CATEGORY_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  SERVICE_CATEGORY_NOTES_FIELD_UNIVERSAL_IDENTIFIER,
  SERVICE_CATEGORY_UNIVERSAL_IDENTIFIER
} from 'src/constants/service-category';
import { defineView } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: SERVICE_CATEGORY_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
  name: 'Categoria di servizio: campi',
  objectUniversalIdentifier: SERVICE_CATEGORY_UNIVERSAL_IDENTIFIER,
  type: 'FIELDS_WIDGET',
  icon: 'IconListDetails',
  position: 0,
  fields: [
    {
      universalIdentifier: '770a5f92-c3c7-4e50-826d-e0f7f04edfee',
      fieldMetadataUniversalIdentifier: SERVICE_CATEGORY_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 240
    },
    {
      universalIdentifier: '4bd2b051-90a8-4ba9-9ea5-811bb5fab5f6',
      fieldMetadataUniversalIdentifier: SERVICE_CATEGORY_NOTES_FIELD_UNIVERSAL_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 160
    }
  ]
});
