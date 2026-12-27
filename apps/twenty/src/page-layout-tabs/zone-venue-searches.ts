import {
  ZONE_VENUE_SEARCHES_FIELD_UNIVERSAL_IDENTIFIER,
  ZONE_VENUE_SEARCHES_VIEW_UNIVERSAL_IDENTIFIER,
  ZONE_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER
} from 'src/constants/zone';
import { definePageLayoutTab, PageLayoutTabLayoutMode } from 'twenty-sdk/define';

export default definePageLayoutTab({
  universalIdentifier: 'a8e3dafe-23fc-4325-85b6-1b6656fb3467',
  pageLayoutUniversalIdentifier: ZONE_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER,
  title: 'Ricerche sedi',
  position: 12,
  icon: 'IconWorldSearch',
  layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
  widgets: [
    {
      universalIdentifier: '9c55706d-ef5b-4268-a9d6-06928946ccf5',
      title: 'Ricerche sedi',
      type: 'FIELD',
      configuration: {
        configurationType: 'FIELD',
        fieldMetadataId: ZONE_VENUE_SEARCHES_FIELD_UNIVERSAL_IDENTIFIER,
        fieldDisplayMode: 'TABLE',
        viewId: ZONE_VENUE_SEARCHES_VIEW_UNIVERSAL_IDENTIFIER
      }
    }
  ]
});
