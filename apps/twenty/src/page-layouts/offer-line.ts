import {
  OFFER_LINE_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
  OFFER_LINE_UNIVERSAL_IDENTIFIER
} from 'src/constants/offer-line';
import { definePageLayout, PageLayoutTabLayoutMode, PageLayoutType } from 'twenty-sdk/define';

export default definePageLayout({
  universalIdentifier: '4d377cb4-9805-4687-8d35-efe6bde7a1b7',
  name: 'Riga dell’offerta',
  type: PageLayoutType.RECORD_PAGE,
  objectUniversalIdentifier: OFFER_LINE_UNIVERSAL_IDENTIFIER,
  tabs: [
    {
      universalIdentifier: '30a85736-be3c-4572-bbee-60c32858566a',
      title: 'Dettagli',
      position: 10,
      icon: 'IconHome',
      layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
      widgets: [
        {
          universalIdentifier: '160f524b-4640-4831-9f91-dee71f14249d',
          title: 'Dettagli',
          type: 'FIELDS',
          configuration: {
            configurationType: 'FIELDS',
            viewUniversalIdentifier: OFFER_LINE_FIELDS_VIEW_UNIVERSAL_IDENTIFIER
          }
        }
      ]
    },
    {
      universalIdentifier: 'a6908c1c-c363-416e-8af2-40f710fe7fea',
      title: 'Cronologia',
      position: 20,
      icon: 'IconTimelineEvent',
      layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
      widgets: [
        {
          universalIdentifier: '383b711d-a278-4800-8b6f-a63c1adaba6d',
          title: 'Cronologia',
          type: 'TIMELINE',
          configuration: { configurationType: 'TIMELINE' }
        }
      ]
    }
  ]
});
