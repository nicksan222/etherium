import {
  EVENT_REQUEST_INTERACTIONS_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_INTERACTIONS_VIEW_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER
} from 'src/constants/event-request';
import { definePageLayoutTab, PageLayoutTabLayoutMode } from 'twenty-sdk/define';

export default definePageLayoutTab({
  universalIdentifier: '5757b684-cf7c-46c7-a2c8-09711b14927e',
  pageLayoutUniversalIdentifier: EVENT_REQUEST_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER,
  title: 'Interazioni',
  position: 11,
  icon: 'IconMessages',
  layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
  widgets: [
    {
      universalIdentifier: '610d0726-69ce-4026-8096-0b37b090bd09',
      title: 'Interazioni',
      type: 'FIELD',
      configuration: {
        configurationType: 'FIELD',
        fieldMetadataId: EVENT_REQUEST_INTERACTIONS_FIELD_UNIVERSAL_IDENTIFIER,
        fieldDisplayMode: 'TABLE',
        viewId: EVENT_REQUEST_INTERACTIONS_VIEW_UNIVERSAL_IDENTIFIER
      }
    }
  ]
});
