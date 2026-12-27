import {
  ZONE_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
  ZONE_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER,
  ZONE_UNIVERSAL_IDENTIFIER
} from 'src/constants/zone';
import { definePageLayout, PageLayoutTabLayoutMode, PageLayoutType } from 'twenty-sdk/define';

export default definePageLayout({
  universalIdentifier: ZONE_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER,
  name: 'Zona',
  type: PageLayoutType.RECORD_PAGE,
  objectUniversalIdentifier: ZONE_UNIVERSAL_IDENTIFIER,
  tabs: [
    {
      universalIdentifier: '2f85fc36-ce59-4bbe-87ca-05e681d1a76a',
      title: 'Dettagli',
      position: 10,
      icon: 'IconHome',
      layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
      widgets: [
        {
          universalIdentifier: '2666834f-db2d-4d20-81bf-444be9c7aab8',
          title: 'Dettagli',
          type: 'FIELDS',
          configuration: {
            configurationType: 'FIELDS',
            viewUniversalIdentifier: ZONE_FIELDS_VIEW_UNIVERSAL_IDENTIFIER
          }
        }
      ]
    },
    {
      universalIdentifier: 'a92565f1-23da-4306-9908-6f6ae1214e30',
      title: 'Cronologia',
      position: 20,
      icon: 'IconTimelineEvent',
      layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
      widgets: [
        {
          universalIdentifier: '3b50d7f8-8d5b-4f9c-8bc5-ee80889d545f',
          title: 'Cronologia',
          type: 'TIMELINE',
          configuration: { configurationType: 'TIMELINE' }
        }
      ]
    }
  ]
});
