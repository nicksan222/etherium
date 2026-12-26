import {
  VENUE_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
  VENUE_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER,
  VENUE_UNIVERSAL_IDENTIFIER
} from 'src/constants/venue';
import { definePageLayout, PageLayoutTabLayoutMode, PageLayoutType } from 'twenty-sdk/define';

export default definePageLayout({
  universalIdentifier: VENUE_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER,
  name: 'Sede',
  type: PageLayoutType.RECORD_PAGE,
  objectUniversalIdentifier: VENUE_UNIVERSAL_IDENTIFIER,
  tabs: [
    {
      universalIdentifier: 'eb6c5467-e211-4d10-abbb-11d38773bc97',
      title: 'Dettagli',
      position: 10,
      icon: 'IconHome',
      layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
      widgets: [
        {
          universalIdentifier: 'd6e35cfb-1c14-4796-b9cc-761413231e39',
          title: 'Dettagli',
          type: 'FIELDS',
          configuration: {
            configurationType: 'FIELDS',
            viewUniversalIdentifier: VENUE_FIELDS_VIEW_UNIVERSAL_IDENTIFIER
          }
        }
      ]
    },
    {
      universalIdentifier: '29adc5af-7817-41f7-9099-a8327d7bd9ac',
      title: 'Cronologia',
      position: 20,
      icon: 'IconTimelineEvent',
      layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
      widgets: [
        {
          universalIdentifier: '335c2e90-7668-4431-aff0-bbc3eb1ba447',
          title: 'Cronologia',
          type: 'TIMELINE',
          configuration: { configurationType: 'TIMELINE' }
        }
      ]
    }
  ]
});
