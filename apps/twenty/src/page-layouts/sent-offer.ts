import {
  SENT_OFFER_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
  SENT_OFFER_UNIVERSAL_IDENTIFIER
} from 'src/constants/sent-offer';
import { definePageLayout, PageLayoutTabLayoutMode, PageLayoutType } from 'twenty-sdk/define';

export default definePageLayout({
  universalIdentifier: 'e795df3e-8985-4000-b13f-5c625fbbb900',
  name: 'Offerta inviata',
  type: PageLayoutType.RECORD_PAGE,
  objectUniversalIdentifier: SENT_OFFER_UNIVERSAL_IDENTIFIER,
  tabs: [
    {
      universalIdentifier: '04a88fca-07b8-4be5-8488-4a54723e0270',
      title: 'Dettagli',
      position: 10,
      icon: 'IconHome',
      layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
      widgets: [
        {
          universalIdentifier: 'a1cf47f4-c88e-4405-8e50-b136d4cc4ee4',
          title: 'Dettagli',
          type: 'FIELDS',
          configuration: {
            configurationType: 'FIELDS',
            viewUniversalIdentifier: SENT_OFFER_FIELDS_VIEW_UNIVERSAL_IDENTIFIER
          }
        }
      ]
    },
    {
      universalIdentifier: 'd32a8bae-7d3d-48db-ba77-0de54e25c38e',
      title: 'Cronologia',
      position: 20,
      icon: 'IconTimelineEvent',
      layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
      widgets: [
        {
          universalIdentifier: '4562876a-bfd8-465c-890b-6e3f3785e8f4',
          title: 'Cronologia',
          type: 'TIMELINE',
          configuration: { configurationType: 'TIMELINE' }
        }
      ]
    }
  ]
});
