import {
  TEMPLATE_ITEM_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
  TEMPLATE_ITEM_UNIVERSAL_IDENTIFIER
} from 'src/constants/template-item';
import { definePageLayout, PageLayoutTabLayoutMode, PageLayoutType } from 'twenty-sdk/define';

export default definePageLayout({
  universalIdentifier: 'c4157c9c-607a-43d2-bb3c-03158d03d1ac',
  name: 'Voce del modello',
  type: PageLayoutType.RECORD_PAGE,
  objectUniversalIdentifier: TEMPLATE_ITEM_UNIVERSAL_IDENTIFIER,
  tabs: [
    {
      universalIdentifier: 'bd18ffab-a399-4592-bce5-62fe425d9006',
      title: 'Dettagli',
      position: 10,
      icon: 'IconHome',
      layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
      widgets: [
        {
          universalIdentifier: '6b6012bc-9910-4358-a815-51db420f1c05',
          title: 'Dettagli',
          type: 'FIELDS',
          configuration: {
            configurationType: 'FIELDS',
            viewUniversalIdentifier: TEMPLATE_ITEM_FIELDS_VIEW_UNIVERSAL_IDENTIFIER
          }
        }
      ]
    },
    {
      universalIdentifier: 'b8418550-7472-4aac-89ef-ccf773db507c',
      title: 'Cronologia',
      position: 20,
      icon: 'IconTimelineEvent',
      layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
      widgets: [
        {
          universalIdentifier: '582360ca-31a7-4174-acad-b52b30af88a5',
          title: 'Cronologia',
          type: 'TIMELINE',
          configuration: { configurationType: 'TIMELINE' }
        }
      ]
    }
  ]
});
