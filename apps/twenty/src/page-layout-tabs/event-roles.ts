import {
  EVENT_PROJECT_EVENT_ROLES_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_PROJECT_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER,
  EVENT_ROLES_VIEW_UNIVERSAL_IDENTIFIER
} from 'src/constants/event-project';
import { definePageLayoutTab, PageLayoutTabLayoutMode } from 'twenty-sdk/define';

export default definePageLayoutTab({
  universalIdentifier: '47128b14-a9d9-4a28-8b20-5c2a032f822b',
  pageLayoutUniversalIdentifier: EVENT_PROJECT_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER,
  title: 'Persone',
  position: 17,
  icon: 'IconUsers',
  layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
  widgets: [
    {
      universalIdentifier: '53102890-16e1-40b5-b09f-729aa0536ebf',
      title: 'Persone',
      type: 'FIELD',
      configuration: {
        configurationType: 'FIELD',
        fieldMetadataId: EVENT_PROJECT_EVENT_ROLES_FIELD_UNIVERSAL_IDENTIFIER,
        fieldDisplayMode: 'TABLE',
        viewId: EVENT_ROLES_VIEW_UNIVERSAL_IDENTIFIER
      }
    }
  ]
});
