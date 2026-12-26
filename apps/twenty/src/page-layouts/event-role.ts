import {
  EVENT_ROLE_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
  EVENT_ROLE_UNIVERSAL_IDENTIFIER
} from 'src/constants/event-role';
import { definePageLayout, PageLayoutTabLayoutMode, PageLayoutType } from 'twenty-sdk/define';

export default definePageLayout({
  universalIdentifier: '31842e34-d431-4d73-924d-8a0ac55b0e2b',
  name: 'Ruolo nell’evento',
  type: PageLayoutType.RECORD_PAGE,
  objectUniversalIdentifier: EVENT_ROLE_UNIVERSAL_IDENTIFIER,
  tabs: [
    {
      universalIdentifier: '53cf360a-88c6-4558-a1ec-0fbf4bcc08ec',
      title: 'Dettagli',
      position: 10,
      icon: 'IconHome',
      layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
      widgets: [
        {
          universalIdentifier: 'b5df8437-abe3-4404-9ea3-6571524a30f7',
          title: 'Dettagli',
          type: 'FIELDS',
          configuration: {
            configurationType: 'FIELDS',
            viewUniversalIdentifier: EVENT_ROLE_FIELDS_VIEW_UNIVERSAL_IDENTIFIER
          }
        }
      ]
    },
    {
      universalIdentifier: 'd7c8ad4d-cfea-4937-a274-e49719cab0d9',
      title: 'Cronologia',
      position: 20,
      icon: 'IconTimelineEvent',
      layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
      widgets: [
        {
          universalIdentifier: '2d6641b1-2686-4e9a-b818-e61048ab9c98',
          title: 'Cronologia',
          type: 'TIMELINE',
          configuration: { configurationType: 'TIMELINE' }
        }
      ]
    }
  ]
});
