import {
  ZONE_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER,
  ZONE_SUPPLIERS_FIELD_UNIVERSAL_IDENTIFIER,
  ZONE_SUPPLIERS_VIEW_UNIVERSAL_IDENTIFIER
} from 'src/constants/zone';
import { definePageLayoutTab, PageLayoutTabLayoutMode } from 'twenty-sdk/define';

export default definePageLayoutTab({
  universalIdentifier: '64e9487c-f9db-4a26-ab4b-f948f0c67377',
  pageLayoutUniversalIdentifier: ZONE_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER,
  title: 'Fornitori',
  position: 12,
  icon: 'IconTruckDelivery',
  layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
  widgets: [
    {
      universalIdentifier: '94455594-b780-4db5-a6f7-36f533086ddf',
      title: 'Fornitori',
      type: 'FIELD',
      configuration: {
        configurationType: 'FIELD',
        fieldMetadataId: ZONE_SUPPLIERS_FIELD_UNIVERSAL_IDENTIFIER,
        fieldDisplayMode: 'TABLE',
        viewId: ZONE_SUPPLIERS_VIEW_UNIVERSAL_IDENTIFIER
      }
    }
  ]
});
