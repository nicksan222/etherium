import {
  ZONE_COVERAGES_FIELD_UNIVERSAL_IDENTIFIER,
  ZONE_COVERAGES_VIEW_UNIVERSAL_IDENTIFIER,
  ZONE_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER
} from 'src/constants/zone';
import { definePageLayoutTab, PageLayoutTabLayoutMode } from 'twenty-sdk/define';

export default definePageLayoutTab({
  universalIdentifier: 'f093672d-2845-4b84-ad84-ce96f635186f',
  pageLayoutUniversalIdentifier: ZONE_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER,
  title: 'Chi la copre',
  position: 11,
  icon: 'IconMapPins',
  layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
  widgets: [
    {
      universalIdentifier: '56ecae71-9b2c-446a-90d8-30fb618264f5',
      title: 'Chi la copre',
      type: 'FIELD',
      configuration: {
        configurationType: 'FIELD',
        fieldMetadataId: ZONE_COVERAGES_FIELD_UNIVERSAL_IDENTIFIER,
        fieldDisplayMode: 'TABLE',
        viewId: ZONE_COVERAGES_VIEW_UNIVERSAL_IDENTIFIER
      }
    }
  ]
});
