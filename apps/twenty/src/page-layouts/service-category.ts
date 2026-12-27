import {
  SERVICE_CATEGORY_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
  SERVICE_CATEGORY_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER,
  SERVICE_CATEGORY_UNIVERSAL_IDENTIFIER
} from 'src/constants/service-category';
import { definePageLayout, PageLayoutTabLayoutMode, PageLayoutType } from 'twenty-sdk/define';

export default definePageLayout({
  universalIdentifier: SERVICE_CATEGORY_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER,
  name: 'Categoria di servizio',
  type: PageLayoutType.RECORD_PAGE,
  objectUniversalIdentifier: SERVICE_CATEGORY_UNIVERSAL_IDENTIFIER,
  tabs: [
    {
      universalIdentifier: 'eba48d59-c9ff-4560-b34a-3dd046da9d60',
      title: 'Dettagli',
      position: 10,
      icon: 'IconHome',
      layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
      widgets: [
        {
          universalIdentifier: 'afb5a037-bbf6-415f-9b7d-08f23e726948',
          title: 'Dettagli',
          type: 'FIELDS',
          configuration: {
            configurationType: 'FIELDS',
            viewUniversalIdentifier: SERVICE_CATEGORY_FIELDS_VIEW_UNIVERSAL_IDENTIFIER
          }
        }
      ]
    },
    {
      universalIdentifier: '1d852020-1c16-41d6-a057-7511589526d7',
      title: 'Cronologia',
      position: 20,
      icon: 'IconTimelineEvent',
      layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
      widgets: [
        {
          universalIdentifier: 'f8da2a27-a8d4-48fb-8c3e-b553a12f03bd',
          title: 'Cronologia',
          type: 'TIMELINE',
          configuration: { configurationType: 'TIMELINE' }
        }
      ]
    }
  ]
});
