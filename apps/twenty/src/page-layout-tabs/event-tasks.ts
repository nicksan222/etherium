import {
  EVENT_PROJECT_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER,
  EVENT_PROJECT_TASKS_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_TASKS_VIEW_UNIVERSAL_IDENTIFIER
} from 'src/constants/event-project';
import { definePageLayoutTab, PageLayoutTabLayoutMode } from 'twenty-sdk/define';

export default definePageLayoutTab({
  universalIdentifier: 'f42fe0fc-3fb7-4877-9933-8ad060bda7eb',
  pageLayoutUniversalIdentifier: EVENT_PROJECT_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER,
  title: 'Attività',
  position: 13,
  icon: 'IconCheckbox',
  layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
  widgets: [
    {
      universalIdentifier: '61127f46-ee1e-492b-9310-eee85ce642a3',
      title: 'Attività',
      type: 'FIELD',
      configuration: {
        configurationType: 'FIELD',
        fieldMetadataId: EVENT_PROJECT_TASKS_FIELD_UNIVERSAL_IDENTIFIER,
        fieldDisplayMode: 'TABLE',
        viewId: EVENT_TASKS_VIEW_UNIVERSAL_IDENTIFIER
      }
    }
  ]
});
