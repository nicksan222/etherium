import {
  VENUE_INTERACTIONS_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_INTERACTIONS_VIEW_UNIVERSAL_IDENTIFIER,
  VENUE_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER
} from 'src/constants/venue';
import { definePageLayoutTab, PageLayoutTabLayoutMode } from 'twenty-sdk/define';

export default definePageLayoutTab({
  universalIdentifier: 'add979e0-c6e1-4c64-af35-90b3d8340ad3',
  pageLayoutUniversalIdentifier: VENUE_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER,
  title: 'Interazioni',
  position: 12,
  icon: 'IconMessages',
  layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
  widgets: [
    {
      universalIdentifier: '0169ed0a-ff2b-48d6-99dc-6d039a373fb4',
      title: 'Interazioni',
      type: 'FIELD',
      configuration: {
        configurationType: 'FIELD',
        fieldMetadataId: VENUE_INTERACTIONS_FIELD_UNIVERSAL_IDENTIFIER,
        fieldDisplayMode: 'TABLE',
        viewId: VENUE_INTERACTIONS_VIEW_UNIVERSAL_IDENTIFIER
      }
    }
  ]
});
