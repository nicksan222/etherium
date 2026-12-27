import {
  FOUND_VENUE_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
  FOUND_VENUE_UNIVERSAL_IDENTIFIER
} from 'src/constants/found-venue';
import { definePageLayout, PageLayoutTabLayoutMode, PageLayoutType } from 'twenty-sdk/define';

export default definePageLayout({
  universalIdentifier: '79cc68bb-537f-49e6-9d3f-1061b3aad2fb',
  name: 'Sede trovata',
  type: PageLayoutType.RECORD_PAGE,
  objectUniversalIdentifier: FOUND_VENUE_UNIVERSAL_IDENTIFIER,
  tabs: [
    {
      universalIdentifier: 'ea834080-0e82-4c2f-8b96-4e9180aa1198',
      title: 'Dettagli',
      position: 10,
      icon: 'IconHome',
      layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
      widgets: [
        {
          universalIdentifier: '5184bc17-e210-4288-a5fc-0a9418a8d9ae',
          title: 'Dettagli',
          type: 'FIELDS',
          configuration: {
            configurationType: 'FIELDS',
            viewUniversalIdentifier: FOUND_VENUE_FIELDS_VIEW_UNIVERSAL_IDENTIFIER
          }
        }
      ]
    },
    {
      universalIdentifier: 'e34a9db6-412c-4e2c-8df4-2773fddfdd73',
      title: 'Cronologia',
      position: 20,
      icon: 'IconTimelineEvent',
      layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
      widgets: [
        {
          universalIdentifier: 'be62a909-2400-4b48-a99c-b8db94c42c97',
          title: 'Cronologia',
          type: 'TIMELINE',
          configuration: { configurationType: 'TIMELINE' }
        }
      ]
    }
  ]
});
