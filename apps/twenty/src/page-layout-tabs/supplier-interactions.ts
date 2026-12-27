import {
  SUPPLIER_INTERACTIONS_FIELD_UNIVERSAL_IDENTIFIER,
  SUPPLIER_INTERACTIONS_VIEW_UNIVERSAL_IDENTIFIER,
  SUPPLIER_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER
} from 'src/constants/supplier';
import { definePageLayoutTab, PageLayoutTabLayoutMode } from 'twenty-sdk/define';

export default definePageLayoutTab({
  universalIdentifier: '92333e30-d838-46ba-a9f9-75c1237906f2',
  pageLayoutUniversalIdentifier: SUPPLIER_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER,
  title: 'Interazioni',
  position: 11,
  icon: 'IconMessages',
  layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
  widgets: [
    {
      universalIdentifier: '3e24eb5a-f0a1-4326-8f5e-61a98c18c15b',
      title: 'Interazioni',
      type: 'FIELD',
      configuration: {
        configurationType: 'FIELD',
        fieldMetadataId: SUPPLIER_INTERACTIONS_FIELD_UNIVERSAL_IDENTIFIER,
        fieldDisplayMode: 'TABLE',
        viewId: SUPPLIER_INTERACTIONS_VIEW_UNIVERSAL_IDENTIFIER
      }
    }
  ]
});
