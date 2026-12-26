import {
  EVENT_SESSION_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
  EVENT_SESSION_UNIVERSAL_IDENTIFIER
} from 'src/constants/event-session';
import { definePageLayout, PageLayoutTabLayoutMode, PageLayoutType } from 'twenty-sdk/define';

export default definePageLayout({
  universalIdentifier: '737a497f-8968-4fe7-942a-f506984dd5e3',
  name: 'Sessione',
  type: PageLayoutType.RECORD_PAGE,
  objectUniversalIdentifier: EVENT_SESSION_UNIVERSAL_IDENTIFIER,
  tabs: [
    {
      universalIdentifier: '00d74752-1308-446e-a617-ee15d0b3a808',
      title: 'Dettagli',
      position: 10,
      icon: 'IconHome',
      layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
      widgets: [
        {
          universalIdentifier: '89c17030-20c5-4bbd-b5f0-e0ee8e95b5d9',
          title: 'Dettagli',
          type: 'FIELDS',
          configuration: {
            configurationType: 'FIELDS',
            viewUniversalIdentifier: EVENT_SESSION_FIELDS_VIEW_UNIVERSAL_IDENTIFIER
          }
        }
      ]
    },
    {
      universalIdentifier: '6794eb31-1a51-4219-8804-f5f4b1851614',
      title: 'Cronologia',
      position: 20,
      icon: 'IconTimelineEvent',
      layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
      widgets: [
        {
          universalIdentifier: '22985d9a-9859-4f78-8e8d-96e35cdbac99',
          title: 'Cronologia',
          type: 'TIMELINE',
          configuration: { configurationType: 'TIMELINE' }
        }
      ]
    }
  ]
});
