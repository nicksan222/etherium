import {
  VENUE_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER,
  VENUE_SPACES_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_SPACES_VIEW_UNIVERSAL_IDENTIFIER
} from 'src/constants/venue';
import { definePageLayoutTab, PageLayoutTabLayoutMode } from 'twenty-sdk/define';

export default definePageLayoutTab({
  universalIdentifier: '7da26102-81f4-45cb-aa02-732425740044',
  pageLayoutUniversalIdentifier: VENUE_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER,
  title: 'Spazi',
  position: 11,
  icon: 'IconDoor',
  layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
  widgets: [
    {
      universalIdentifier: 'e2fdc98d-06a1-4c49-b6e7-06ca737abfd2',
      title: 'Spazi',
      type: 'FIELD',
      configuration: {
        configurationType: 'FIELD',
        fieldMetadataId: VENUE_SPACES_FIELD_UNIVERSAL_IDENTIFIER,
        fieldDisplayMode: 'TABLE',
        viewId: VENUE_SPACES_VIEW_UNIVERSAL_IDENTIFIER
      }
    }
  ]
});
