import {
  BUDGET_LINE_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
  BUDGET_LINE_UNIVERSAL_IDENTIFIER
} from 'src/constants/budget-line';
import { definePageLayout, PageLayoutTabLayoutMode, PageLayoutType } from 'twenty-sdk/define';

export default definePageLayout({
  universalIdentifier: 'd35b4f1f-a3c6-4ac4-8719-a5b3128268d6',
  name: 'Voce di budget',
  type: PageLayoutType.RECORD_PAGE,
  objectUniversalIdentifier: BUDGET_LINE_UNIVERSAL_IDENTIFIER,
  tabs: [
    {
      universalIdentifier: '40956150-ef5c-490b-93f6-a8025224cf67',
      title: 'Dettagli',
      position: 10,
      icon: 'IconHome',
      layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
      widgets: [
        {
          universalIdentifier: '2218fda5-cca2-4065-9a79-37ff127a823a',
          title: 'Dettagli',
          type: 'FIELDS',
          configuration: {
            configurationType: 'FIELDS',
            viewUniversalIdentifier: BUDGET_LINE_FIELDS_VIEW_UNIVERSAL_IDENTIFIER
          }
        }
      ]
    },
    {
      universalIdentifier: '9ece0f60-d061-4793-9e2a-2c578a794bff',
      title: 'Cronologia',
      position: 20,
      icon: 'IconTimelineEvent',
      layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
      widgets: [
        {
          universalIdentifier: 'f695d806-1f19-4b66-8c57-5fdd0c54c8dc',
          title: 'Cronologia',
          type: 'TIMELINE',
          configuration: { configurationType: 'TIMELINE' }
        }
      ]
    }
  ]
});
