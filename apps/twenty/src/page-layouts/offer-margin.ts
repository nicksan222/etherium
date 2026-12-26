import {
  OFFER_MARGIN_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
  OFFER_MARGIN_UNIVERSAL_IDENTIFIER
} from 'src/constants/offer-margin';
import { definePageLayout, PageLayoutTabLayoutMode, PageLayoutType } from 'twenty-sdk/define';

export default definePageLayout({
  universalIdentifier: 'e639c714-5589-4e48-bfdc-539a82d8f583',
  name: 'Margine dell’offerta',
  type: PageLayoutType.RECORD_PAGE,
  objectUniversalIdentifier: OFFER_MARGIN_UNIVERSAL_IDENTIFIER,
  tabs: [
    {
      universalIdentifier: '28df74f0-0fe8-41c9-a4ac-19d4d71d320f',
      title: 'Dettagli',
      position: 10,
      icon: 'IconHome',
      layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
      widgets: [
        {
          universalIdentifier: '49c976f5-5fd4-467c-82ef-ad02fb2912af',
          title: 'Dettagli',
          type: 'FIELDS',
          configuration: {
            configurationType: 'FIELDS',
            viewUniversalIdentifier: OFFER_MARGIN_FIELDS_VIEW_UNIVERSAL_IDENTIFIER
          }
        }
      ]
    },
    {
      universalIdentifier: '57904d3a-10fa-443b-8e04-720ca442f8ce',
      title: 'Cronologia',
      position: 20,
      icon: 'IconTimelineEvent',
      layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
      widgets: [
        {
          universalIdentifier: '79411c87-8f40-468d-ae51-c35e3655b40e',
          title: 'Cronologia',
          type: 'TIMELINE',
          configuration: { configurationType: 'TIMELINE' }
        }
      ]
    }
  ]
});
