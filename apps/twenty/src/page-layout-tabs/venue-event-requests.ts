import {
  VENUE_EVENT_REQUESTS_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_EVENT_REQUESTS_VIEW_UNIVERSAL_IDENTIFIER,
  VENUE_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER
} from 'src/constants/venue';
import { definePageLayoutTab, PageLayoutTabLayoutMode } from 'twenty-sdk/define';

export default definePageLayoutTab({
  universalIdentifier: 'db1329a7-042e-4921-b56d-4ccdf2654926',
  pageLayoutUniversalIdentifier: VENUE_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER,
  title: 'Richieste',
  position: 13,
  icon: 'IconMessageQuestion',
  layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
  widgets: [
    {
      universalIdentifier: '4f37dd92-7d2e-4e73-a1ca-87b26817c39e',
      title: 'Richieste',
      type: 'FIELD',
      configuration: {
        configurationType: 'FIELD',
        fieldMetadataId: VENUE_EVENT_REQUESTS_FIELD_UNIVERSAL_IDENTIFIER,
        fieldDisplayMode: 'TABLE',
        viewId: VENUE_EVENT_REQUESTS_VIEW_UNIVERSAL_IDENTIFIER
      }
    }
  ]
});
