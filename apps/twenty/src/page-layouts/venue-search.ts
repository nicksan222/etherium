import {
  VENUE_SEARCH_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
  VENUE_SEARCH_UNIVERSAL_IDENTIFIER,
  VENUE_SEARCH_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER
} from 'src/constants/venue-search';
import { definePageLayout, PageLayoutTabLayoutMode, PageLayoutType } from 'twenty-sdk/define';

export default definePageLayout({
  universalIdentifier: VENUE_SEARCH_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER,
  name: 'Ricerca sedi',
  type: PageLayoutType.RECORD_PAGE,
  objectUniversalIdentifier: VENUE_SEARCH_UNIVERSAL_IDENTIFIER,
  tabs: [
    {
      universalIdentifier: 'dfe6ae11-c092-4809-ae5c-4569209f365a',
      title: 'Dettagli',
      position: 10,
      icon: 'IconHome',
      layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
      widgets: [
        {
          universalIdentifier: '38f28a62-2eb1-427f-97a4-7e54cc9eaf0a',
          title: 'Dettagli',
          type: 'FIELDS',
          configuration: {
            configurationType: 'FIELDS',
            viewUniversalIdentifier: VENUE_SEARCH_FIELDS_VIEW_UNIVERSAL_IDENTIFIER
          }
        }
      ]
    },
    {
      universalIdentifier: '413c83d7-b313-43a3-ac0f-800ca2d71207',
      title: 'Cronologia',
      position: 20,
      icon: 'IconTimelineEvent',
      layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
      widgets: [
        {
          universalIdentifier: '4ceeeca9-c893-462f-9e23-9e6f4b798b7d',
          title: 'Cronologia',
          type: 'TIMELINE',
          configuration: { configurationType: 'TIMELINE' }
        }
      ]
    }
  ]
});
