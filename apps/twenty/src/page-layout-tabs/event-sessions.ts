import {
  EVENT_PROJECT_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER,
  EVENT_PROJECT_SESSIONS_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_SESSIONS_VIEW_UNIVERSAL_IDENTIFIER
} from 'src/constants/event-project';
import { definePageLayoutTab, PageLayoutTabLayoutMode } from 'twenty-sdk/define';

export default definePageLayoutTab({
  universalIdentifier: '00a70c76-e19c-45cc-8cb0-9ef8d7490e64',
  pageLayoutUniversalIdentifier: EVENT_PROJECT_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER,
  title: 'Sessioni',
  position: 11,
  icon: 'IconClock',
  layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
  widgets: [
    {
      universalIdentifier: '8c5b0e5e-b3e0-426b-8462-010931ad5700',
      title: 'Sessioni',
      type: 'FIELD',
      configuration: {
        configurationType: 'FIELD',
        fieldMetadataId: EVENT_PROJECT_SESSIONS_FIELD_UNIVERSAL_IDENTIFIER,
        fieldDisplayMode: 'TABLE',
        viewId: EVENT_SESSIONS_VIEW_UNIVERSAL_IDENTIFIER
      }
    }
  ]
});
