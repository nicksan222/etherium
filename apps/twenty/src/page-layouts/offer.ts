import {
  OFFER_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
  OFFER_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER,
  OFFER_UNIVERSAL_IDENTIFIER
} from 'src/constants/offer';
import { definePageLayout, PageLayoutTabLayoutMode, PageLayoutType } from 'twenty-sdk/define';

export default definePageLayout({
  universalIdentifier: OFFER_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER,
  name: 'Offerta',
  type: PageLayoutType.RECORD_PAGE,
  objectUniversalIdentifier: OFFER_UNIVERSAL_IDENTIFIER,
  tabs: [
    {
      universalIdentifier: '854fdd3b-f10d-4a30-b352-9a841991674e',
      title: 'Dettagli',
      position: 10,
      icon: 'IconHome',
      layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
      widgets: [
        {
          universalIdentifier: 'b049a57e-8531-4d55-b7d2-f74bfdbbf3ca',
          title: 'Dettagli',
          type: 'FIELDS',
          configuration: {
            configurationType: 'FIELDS',
            viewUniversalIdentifier: OFFER_FIELDS_VIEW_UNIVERSAL_IDENTIFIER
          }
        }
      ]
    },
    {
      universalIdentifier: 'a56b7008-dc21-44cb-af34-7f83cadb0ddb',
      title: 'Cronologia',
      position: 20,
      icon: 'IconTimelineEvent',
      layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
      widgets: [
        {
          universalIdentifier: '7a258e87-a878-4171-a344-7d6225ce704a',
          title: 'Cronologia',
          type: 'TIMELINE',
          configuration: { configurationType: 'TIMELINE' }
        }
      ]
    }
  ]
});
