import {
  EVENT_TEMPLATE_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
  EVENT_TEMPLATE_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER,
  EVENT_TEMPLATE_UNIVERSAL_IDENTIFIER
} from 'src/constants/event-template';
import { definePageLayout, PageLayoutTabLayoutMode, PageLayoutType } from 'twenty-sdk/define';

export default definePageLayout({
  universalIdentifier: EVENT_TEMPLATE_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER,
  name: 'Modello di evento',
  type: PageLayoutType.RECORD_PAGE,
  objectUniversalIdentifier: EVENT_TEMPLATE_UNIVERSAL_IDENTIFIER,
  tabs: [
    {
      universalIdentifier: '25181840-e25a-46c1-ae54-584665ebb9cf',
      title: 'Dettagli',
      position: 10,
      icon: 'IconHome',
      layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
      widgets: [
        {
          universalIdentifier: 'ef62cf77-dad4-4937-a61a-cf294e99509e',
          title: 'Dettagli',
          type: 'FIELDS',
          configuration: {
            configurationType: 'FIELDS',
            viewUniversalIdentifier: EVENT_TEMPLATE_FIELDS_VIEW_UNIVERSAL_IDENTIFIER
          }
        }
      ]
    },
    {
      universalIdentifier: '37f70f96-4958-4436-8705-8b11df42d134',
      title: 'Cronologia',
      position: 20,
      icon: 'IconTimelineEvent',
      layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
      widgets: [
        {
          universalIdentifier: '0a826238-aa5f-4bf9-8812-3af99d419e7e',
          title: 'Cronologia',
          type: 'TIMELINE',
          configuration: { configurationType: 'TIMELINE' }
        }
      ]
    }
  ]
});
