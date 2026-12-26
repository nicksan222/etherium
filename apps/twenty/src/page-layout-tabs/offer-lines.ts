import {
  OFFER_LINES_FIELD_UNIVERSAL_IDENTIFIER,
  OFFER_LINES_VIEW_UNIVERSAL_IDENTIFIER,
  OFFER_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER
} from 'src/constants/offer';
import { definePageLayoutTab, PageLayoutTabLayoutMode } from 'twenty-sdk/define';

export default definePageLayoutTab({
  universalIdentifier: 'c402aefc-4a6c-4768-bed5-b9ac7b80f678',
  pageLayoutUniversalIdentifier: OFFER_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER,
  title: 'Voci',
  position: 11,
  icon: 'IconListDetails',
  layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
  widgets: [
    {
      universalIdentifier: '0f348a45-834e-41e1-bd3e-b3816c25709a',
      title: 'Voci',
      type: 'FIELD',
      configuration: {
        configurationType: 'FIELD',
        fieldMetadataId: OFFER_LINES_FIELD_UNIVERSAL_IDENTIFIER,
        fieldDisplayMode: 'TABLE',
        viewId: OFFER_LINES_VIEW_UNIVERSAL_IDENTIFIER
      }
    }
  ]
});
