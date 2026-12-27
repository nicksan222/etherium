import {
  ZONE_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER,
  ZONE_VENUES_FIELD_UNIVERSAL_IDENTIFIER,
  ZONE_VENUES_VIEW_UNIVERSAL_IDENTIFIER
} from 'src/constants/zone';
import { definePageLayoutTab, PageLayoutTabLayoutMode } from 'twenty-sdk/define';

export default definePageLayoutTab({
  universalIdentifier: '53d95b43-45c9-4398-8ab1-e91e071d93f1',
  pageLayoutUniversalIdentifier: ZONE_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER,
  title: 'Sedi',
  position: 11,
  icon: 'IconBuildingCastle',
  layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
  widgets: [
    {
      universalIdentifier: 'f84492ff-d349-4a2b-9fc6-5144af38df89',
      title: 'Sedi',
      type: 'FIELD',
      configuration: {
        configurationType: 'FIELD',
        fieldMetadataId: ZONE_VENUES_FIELD_UNIVERSAL_IDENTIFIER,
        fieldDisplayMode: 'TABLE',
        viewId: ZONE_VENUES_VIEW_UNIVERSAL_IDENTIFIER
      }
    }
  ]
});
