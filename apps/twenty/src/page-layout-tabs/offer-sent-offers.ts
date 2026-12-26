import {
  OFFER_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER,
  OFFER_SENT_OFFERS_FIELD_UNIVERSAL_IDENTIFIER,
  OFFER_SENT_OFFERS_VIEW_UNIVERSAL_IDENTIFIER
} from 'src/constants/offer';
import { definePageLayoutTab, PageLayoutTabLayoutMode } from 'twenty-sdk/define';

export default definePageLayoutTab({
  universalIdentifier: '5b69c74d-6fa6-4b84-b6bc-c457fc079bea',
  pageLayoutUniversalIdentifier: OFFER_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER,
  title: 'Offerte inviate',
  position: 13,
  icon: 'IconMailForward',
  layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
  widgets: [
    {
      universalIdentifier: 'b7fe5891-8c8a-4f87-855e-a95ed7890b9d',
      title: 'Offerte inviate',
      type: 'FIELD',
      configuration: {
        configurationType: 'FIELD',
        fieldMetadataId: OFFER_SENT_OFFERS_FIELD_UNIVERSAL_IDENTIFIER,
        fieldDisplayMode: 'TABLE',
        viewId: OFFER_SENT_OFFERS_VIEW_UNIVERSAL_IDENTIFIER
      }
    }
  ]
});
