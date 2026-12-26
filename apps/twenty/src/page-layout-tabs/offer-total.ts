import { OFFER_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER } from 'src/constants/offer';
import { OFFER_TOTAL_COMPONENT_UNIVERSAL_IDENTIFIER } from 'src/constants/offer-total';
import { definePageLayoutTab, PageLayoutTabLayoutMode } from 'twenty-sdk/define';

export default definePageLayoutTab({
  universalIdentifier: 'd87fda58-c6e3-48c2-ba68-73f883e72675',
  pageLayoutUniversalIdentifier: OFFER_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER,
  title: 'Totale',
  position: 12,
  icon: 'IconSum',
  layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
  widgets: [
    {
      universalIdentifier: '746616be-16d9-4e0d-bcba-3539a7e2fe32',
      title: 'Totale',
      type: 'FRONT_COMPONENT',
      configuration: {
        configurationType: 'FRONT_COMPONENT',
        frontComponentUniversalIdentifier: OFFER_TOTAL_COMPONENT_UNIVERSAL_IDENTIFIER
      }
    }
  ]
});
