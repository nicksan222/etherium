import {
  SUPPLIER_EVENT_REQUESTS_FIELD_UNIVERSAL_IDENTIFIER,
  SUPPLIER_EVENT_REQUESTS_VIEW_UNIVERSAL_IDENTIFIER,
  SUPPLIER_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER
} from 'src/constants/supplier';
import { definePageLayoutTab, PageLayoutTabLayoutMode } from 'twenty-sdk/define';

export default definePageLayoutTab({
  universalIdentifier: '12fb493d-1bb1-4ac6-8099-b4f9cb42778e',
  pageLayoutUniversalIdentifier: SUPPLIER_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER,
  title: 'Richieste',
  position: 12,
  icon: 'IconMessageQuestion',
  layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
  widgets: [
    {
      universalIdentifier: '06de22b3-eefc-4800-aecb-b3ba24b7b0d6',
      title: 'Richieste',
      type: 'FIELD',
      configuration: {
        configurationType: 'FIELD',
        fieldMetadataId: SUPPLIER_EVENT_REQUESTS_FIELD_UNIVERSAL_IDENTIFIER,
        fieldDisplayMode: 'TABLE',
        viewId: SUPPLIER_EVENT_REQUESTS_VIEW_UNIVERSAL_IDENTIFIER
      }
    }
  ]
});
