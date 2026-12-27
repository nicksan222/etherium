import {
  SERVICE_CATEGORY_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  SERVICE_CATEGORY_NOTES_FIELD_UNIVERSAL_IDENTIFIER,
  SERVICE_CATEGORY_UNIVERSAL_IDENTIFIER
} from 'src/constants/service-category';
import { defineView } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: 'c67e4266-9acb-4e9b-ac55-ae2021671ed0',
  name: 'Categorie di servizio',
  objectUniversalIdentifier: SERVICE_CATEGORY_UNIVERSAL_IDENTIFIER,
  type: 'TABLE',
  icon: 'IconCategory',
  position: 0,
  fields: [
    {
      universalIdentifier: 'eae6c3d9-2187-49cc-b419-b2e41da74539',
      fieldMetadataUniversalIdentifier: SERVICE_CATEGORY_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 240
    },
    {
      universalIdentifier: '8b825cc3-adc8-4934-9127-1875a4843191',
      fieldMetadataUniversalIdentifier: SERVICE_CATEGORY_NOTES_FIELD_UNIVERSAL_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 160
    }
  ]
});
