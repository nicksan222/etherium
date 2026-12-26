import {
  SPACE_CAPACITY_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
  SPACE_CAPACITY_UNIVERSAL_IDENTIFIER
} from 'src/constants/space-capacity';
import { definePageLayout, PageLayoutTabLayoutMode, PageLayoutType } from 'twenty-sdk/define';

export default definePageLayout({
  universalIdentifier: '0b53d78b-4c97-4132-bb39-c0f6519d5dc2',
  name: 'Capienza',
  type: PageLayoutType.RECORD_PAGE,
  objectUniversalIdentifier: SPACE_CAPACITY_UNIVERSAL_IDENTIFIER,
  tabs: [
    {
      universalIdentifier: 'c4504b0d-acd5-411e-8e58-72530dcf45a2',
      title: 'Dettagli',
      position: 10,
      icon: 'IconHome',
      layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
      widgets: [
        {
          universalIdentifier: 'f6a5080f-3956-4496-8ecb-35d7e2ed8fc8',
          title: 'Dettagli',
          type: 'FIELDS',
          configuration: {
            configurationType: 'FIELDS',
            viewUniversalIdentifier: SPACE_CAPACITY_FIELDS_VIEW_UNIVERSAL_IDENTIFIER
          }
        }
      ]
    },
    {
      universalIdentifier: '33c10798-b9c2-499f-be03-8fc5a2db8093',
      title: 'Cronologia',
      position: 20,
      icon: 'IconTimelineEvent',
      layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
      widgets: [
        {
          universalIdentifier: '14ff38b9-a7be-4f39-b509-50eae1ea5030',
          title: 'Cronologia',
          type: 'TIMELINE',
          configuration: { configurationType: 'TIMELINE' }
        }
      ]
    }
  ]
});
