import { EVENT_BUDGET_COMPONENT_UNIVERSAL_IDENTIFIER } from 'src/constants/event-budget';
import { EVENT_PROJECT_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER } from 'src/constants/event-project';
import { definePageLayoutTab, PageLayoutTabLayoutMode } from 'twenty-sdk/define';

export default definePageLayoutTab({
  universalIdentifier: '2a396189-e09d-40e6-b790-5f87ad426f86',
  pageLayoutUniversalIdentifier: EVENT_PROJECT_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER,
  title: 'Budget',
  position: 14,
  icon: 'IconReceipt',
  layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
  widgets: [
    {
      universalIdentifier: 'b4c57308-84e2-40f3-93f7-485205bd031d',
      title: 'Budget',
      type: 'FRONT_COMPONENT',
      configuration: {
        configurationType: 'FRONT_COMPONENT',
        frontComponentUniversalIdentifier: EVENT_BUDGET_COMPONENT_UNIVERSAL_IDENTIFIER
      }
    }
  ]
});
