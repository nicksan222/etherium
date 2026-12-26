import {
  EVENT_BUDGET_LINES_VIEW_UNIVERSAL_IDENTIFIER,
  EVENT_PROJECT_BUDGET_LINES_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_PROJECT_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER
} from 'src/constants/event-project';
import { definePageLayoutTab, PageLayoutTabLayoutMode } from 'twenty-sdk/define';

export default definePageLayoutTab({
  universalIdentifier: '96160d4d-0073-4c2e-a6c9-0abcd424dc0a',
  pageLayoutUniversalIdentifier: EVENT_PROJECT_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER,
  title: 'Voci di budget',
  position: 15,
  icon: 'IconListDetails',
  layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
  widgets: [
    {
      universalIdentifier: '5bb089f9-b203-4d1c-82c3-defe7c87f7c3',
      title: 'Voci di budget',
      type: 'FIELD',
      configuration: {
        configurationType: 'FIELD',
        fieldMetadataId: EVENT_PROJECT_BUDGET_LINES_FIELD_UNIVERSAL_IDENTIFIER,
        fieldDisplayMode: 'TABLE',
        viewId: EVENT_BUDGET_LINES_VIEW_UNIVERSAL_IDENTIFIER
      }
    }
  ]
});
