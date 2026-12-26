import {
  ACTION_LOG_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
  ACTION_LOG_UNIVERSAL_IDENTIFIER
} from 'src/constants/action-log';
import { definePageLayout, PageLayoutTabLayoutMode, PageLayoutType } from 'twenty-sdk/define';

export default definePageLayout({
  universalIdentifier: '4ec663d2-873e-483e-9275-5d29d22f80df',
  name: 'Azione registrata',
  type: PageLayoutType.RECORD_PAGE,
  objectUniversalIdentifier: ACTION_LOG_UNIVERSAL_IDENTIFIER,
  tabs: [
    {
      universalIdentifier: '31747d1f-3310-49b8-8c1a-a17844d715c0',
      title: 'Dettagli',
      position: 10,
      icon: 'IconHome',
      layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
      widgets: [
        {
          universalIdentifier: '5b1f71de-4710-40af-b791-01b50279cd01',
          title: 'Dettagli',
          type: 'FIELDS',
          configuration: {
            configurationType: 'FIELDS',
            viewUniversalIdentifier: ACTION_LOG_FIELDS_VIEW_UNIVERSAL_IDENTIFIER
          }
        }
      ]
    }
  ]
});
