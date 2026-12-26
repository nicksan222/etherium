import {
  EVENT_TEMPLATE_ITEMS_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_TEMPLATE_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER,
  TEMPLATE_ITEMS_VIEW_UNIVERSAL_IDENTIFIER
} from 'src/constants/event-template';
import { definePageLayoutTab, PageLayoutTabLayoutMode } from 'twenty-sdk/define';

export default definePageLayoutTab({
  universalIdentifier: 'f6780662-febe-4b33-837a-a5988e685d65',
  pageLayoutUniversalIdentifier: EVENT_TEMPLATE_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER,
  title: 'Voci',
  position: 11,
  icon: 'IconListDetails',
  layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
  widgets: [
    {
      universalIdentifier: '9c24b746-fd0d-4475-b3d8-0d35472d0924',
      title: 'Voci',
      type: 'FIELD',
      configuration: {
        configurationType: 'FIELD',
        fieldMetadataId: EVENT_TEMPLATE_ITEMS_FIELD_UNIVERSAL_IDENTIFIER,
        fieldDisplayMode: 'TABLE',
        viewId: TEMPLATE_ITEMS_VIEW_UNIVERSAL_IDENTIFIER
      }
    }
  ]
});
