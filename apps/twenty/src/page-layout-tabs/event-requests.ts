import {
  EVENT_PROJECT_EVENT_REQUESTS_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_PROJECT_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER,
  EVENT_REQUESTS_VIEW_UNIVERSAL_IDENTIFIER
} from 'src/constants/event-project';
import { definePageLayoutTab, PageLayoutTabLayoutMode } from 'twenty-sdk/define';

export default definePageLayoutTab({
  universalIdentifier: '5d40eb24-3f24-4568-a764-46e24dfc2ec2',
  pageLayoutUniversalIdentifier: EVENT_PROJECT_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER,
  title: 'Sedi e fornitori',
  position: 18,
  icon: 'IconMessageQuestion',
  layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
  widgets: [
    {
      universalIdentifier: '60c0e53b-ec85-46e3-9ebe-b89aa6f517f5',
      title: 'Sedi e fornitori',
      type: 'FIELD',
      configuration: {
        configurationType: 'FIELD',
        fieldMetadataId: EVENT_PROJECT_EVENT_REQUESTS_FIELD_UNIVERSAL_IDENTIFIER,
        fieldDisplayMode: 'TABLE',
        viewId: EVENT_REQUESTS_VIEW_UNIVERSAL_IDENTIFIER
      }
    }
  ]
});
