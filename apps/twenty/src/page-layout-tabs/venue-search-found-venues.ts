import {
  VENUE_SEARCH_FOUND_VENUES_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_SEARCH_FOUND_VENUES_VIEW_UNIVERSAL_IDENTIFIER,
  VENUE_SEARCH_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER
} from 'src/constants/venue-search';
import { definePageLayoutTab, PageLayoutTabLayoutMode } from 'twenty-sdk/define';

export default definePageLayoutTab({
  universalIdentifier: 'e613654a-9322-4e98-ab6b-789d6c885614',
  pageLayoutUniversalIdentifier: VENUE_SEARCH_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER,
  title: 'Sedi trovate',
  position: 11,
  icon: 'IconMapSearch',
  layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
  widgets: [
    {
      universalIdentifier: 'ad2c7b69-d02d-4366-8325-4ac5456d23d9',
      title: 'Sedi trovate',
      type: 'FIELD',
      configuration: {
        configurationType: 'FIELD',
        fieldMetadataId: VENUE_SEARCH_FOUND_VENUES_FIELD_UNIVERSAL_IDENTIFIER,
        fieldDisplayMode: 'TABLE',
        viewId: VENUE_SEARCH_FOUND_VENUES_VIEW_UNIVERSAL_IDENTIFIER
      }
    }
  ]
});
