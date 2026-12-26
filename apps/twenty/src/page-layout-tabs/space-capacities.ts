import {
  SPACE_CAPACITIES_VIEW_UNIVERSAL_IDENTIFIER,
  VENUE_SPACE_CAPACITIES_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_SPACE_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER
} from 'src/constants/venue-space';
import { definePageLayoutTab, PageLayoutTabLayoutMode } from 'twenty-sdk/define';

export default definePageLayoutTab({
  universalIdentifier: 'e4518b02-7fea-49bd-b04a-26d0aa85d368',
  pageLayoutUniversalIdentifier: VENUE_SPACE_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER,
  title: 'Capienze',
  position: 11,
  icon: 'IconUsersGroup',
  layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
  widgets: [
    {
      universalIdentifier: '3e2dacc1-db2e-41bb-bdbc-b7598828e385',
      title: 'Capienze',
      type: 'FIELD',
      configuration: {
        configurationType: 'FIELD',
        fieldMetadataId: VENUE_SPACE_CAPACITIES_FIELD_UNIVERSAL_IDENTIFIER,
        fieldDisplayMode: 'TABLE',
        viewId: SPACE_CAPACITIES_VIEW_UNIVERSAL_IDENTIFIER
      }
    }
  ]
});
