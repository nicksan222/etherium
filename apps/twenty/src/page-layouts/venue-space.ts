import {
  VENUE_SPACE_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
  VENUE_SPACE_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER,
  VENUE_SPACE_UNIVERSAL_IDENTIFIER
} from 'src/constants/venue-space';
import { definePageLayout, PageLayoutTabLayoutMode, PageLayoutType } from 'twenty-sdk/define';

export default definePageLayout({
  universalIdentifier: VENUE_SPACE_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER,
  name: 'Spazio',
  type: PageLayoutType.RECORD_PAGE,
  objectUniversalIdentifier: VENUE_SPACE_UNIVERSAL_IDENTIFIER,
  tabs: [
    {
      universalIdentifier: '977c6385-a11b-44fa-83d6-d67af01bd9d5',
      title: 'Dettagli',
      position: 10,
      icon: 'IconHome',
      layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
      widgets: [
        {
          universalIdentifier: 'fa5d1e50-78ce-4c37-a14b-7b31af2e73ce',
          title: 'Dettagli',
          type: 'FIELDS',
          configuration: {
            configurationType: 'FIELDS',
            viewUniversalIdentifier: VENUE_SPACE_FIELDS_VIEW_UNIVERSAL_IDENTIFIER
          }
        }
      ]
    },
    {
      universalIdentifier: '7a7221bc-d0c6-496d-9e56-6920901614ab',
      title: 'Cronologia',
      position: 20,
      icon: 'IconTimelineEvent',
      layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
      widgets: [
        {
          universalIdentifier: '1a412218-63a3-453d-861d-9f05819538f0',
          title: 'Cronologia',
          type: 'TIMELINE',
          configuration: { configurationType: 'TIMELINE' }
        }
      ]
    }
  ]
});
