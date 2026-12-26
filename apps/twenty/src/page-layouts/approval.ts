import {
  APPROVAL_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
  APPROVAL_UNIVERSAL_IDENTIFIER
} from 'src/constants/approval';
import { definePageLayout, PageLayoutTabLayoutMode, PageLayoutType } from 'twenty-sdk/define';

export default definePageLayout({
  universalIdentifier: '67842930-7a6e-4def-a4ae-088436b0b9fb',
  name: 'Approvazione',
  type: PageLayoutType.RECORD_PAGE,
  objectUniversalIdentifier: APPROVAL_UNIVERSAL_IDENTIFIER,
  tabs: [
    {
      universalIdentifier: '667d12d3-e92b-48aa-a01d-d94dc510e5eb',
      title: 'Dettagli',
      position: 10,
      icon: 'IconHome',
      layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
      widgets: [
        {
          universalIdentifier: 'a754ebb9-0a85-401d-8f41-e1f253850fee',
          title: 'Dettagli',
          type: 'FIELDS',
          configuration: {
            configurationType: 'FIELDS',
            viewUniversalIdentifier: APPROVAL_FIELDS_VIEW_UNIVERSAL_IDENTIFIER
          }
        }
      ]
    },
    {
      universalIdentifier: 'a15c3f11-54c4-4fea-9e42-2c63a3f828f8',
      title: 'Cronologia',
      position: 20,
      icon: 'IconTimelineEvent',
      layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
      widgets: [
        {
          universalIdentifier: 'ed6f9400-89ca-449f-b5c9-53a19ce3165a',
          title: 'Cronologia',
          type: 'TIMELINE',
          configuration: { configurationType: 'TIMELINE' }
        }
      ]
    }
  ]
});
