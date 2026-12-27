import {
  VENUE_HOSTED_REQUESTS_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_HOSTED_REQUESTS_VIEW_UNIVERSAL_IDENTIFIER,
  VENUE_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER
} from 'src/constants/venue';
import { definePageLayoutTab, PageLayoutTabLayoutMode } from 'twenty-sdk/define';

export default definePageLayoutTab({
  universalIdentifier: '7066e117-6ff3-4898-a1cf-880852cfb15d',
  pageLayoutUniversalIdentifier: VENUE_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER,
  title: 'Fornitori',
  position: 14,
  icon: 'IconTruckDelivery',
  layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
  widgets: [
    {
      universalIdentifier: '3e2b412c-77ff-44e4-8e01-5390ce369439',
      title: 'Fornitori',
      type: 'FIELD',
      configuration: {
        configurationType: 'FIELD',
        fieldMetadataId: VENUE_HOSTED_REQUESTS_FIELD_UNIVERSAL_IDENTIFIER,
        fieldDisplayMode: 'TABLE',
        viewId: VENUE_HOSTED_REQUESTS_VIEW_UNIVERSAL_IDENTIFIER
      }
    }
  ]
});
