import {
  SERVICE_CATEGORY_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER,
  SERVICE_CATEGORY_SUPPLIERS_FIELD_UNIVERSAL_IDENTIFIER,
  SERVICE_CATEGORY_SUPPLIERS_VIEW_UNIVERSAL_IDENTIFIER
} from 'src/constants/service-category';
import { definePageLayoutTab, PageLayoutTabLayoutMode } from 'twenty-sdk/define';

export default definePageLayoutTab({
  universalIdentifier: 'f2dd1b23-3c05-406d-896e-48f62c3d3c3a',
  pageLayoutUniversalIdentifier: SERVICE_CATEGORY_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER,
  title: 'Fornitori',
  position: 11,
  icon: 'IconTruckDelivery',
  layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
  widgets: [
    {
      universalIdentifier: 'b2a418b4-9041-4e12-a23c-0bacfadf1957',
      title: 'Fornitori',
      type: 'FIELD',
      configuration: {
        configurationType: 'FIELD',
        fieldMetadataId: SERVICE_CATEGORY_SUPPLIERS_FIELD_UNIVERSAL_IDENTIFIER,
        fieldDisplayMode: 'TABLE',
        viewId: SERVICE_CATEGORY_SUPPLIERS_VIEW_UNIVERSAL_IDENTIFIER
      }
    }
  ]
});
