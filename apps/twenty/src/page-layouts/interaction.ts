import {
  INTERACTION_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
  INTERACTION_UNIVERSAL_IDENTIFIER
} from 'src/constants/interaction';
import { definePageLayout, PageLayoutTabLayoutMode, PageLayoutType } from 'twenty-sdk/define';

export default definePageLayout({
  universalIdentifier: 'fc38210a-c6a2-42eb-9e4e-891aec767ca7',
  name: 'Interazione',
  type: PageLayoutType.RECORD_PAGE,
  objectUniversalIdentifier: INTERACTION_UNIVERSAL_IDENTIFIER,
  tabs: [
    {
      universalIdentifier: '6883b6ea-54cd-413b-ac2c-66402d12a7b9',
      title: 'Dettagli',
      position: 10,
      icon: 'IconHome',
      layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
      widgets: [
        {
          universalIdentifier: '670b9017-0e27-4985-bc86-284f46434a27',
          title: 'Dettagli',
          type: 'FIELDS',
          configuration: {
            configurationType: 'FIELDS',
            viewUniversalIdentifier: INTERACTION_FIELDS_VIEW_UNIVERSAL_IDENTIFIER
          }
        }
      ]
    },
    {
      universalIdentifier: '42248a47-8648-48c7-8af2-b936b7589f3a',
      title: 'Cronologia',
      position: 20,
      icon: 'IconTimelineEvent',
      layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
      widgets: [
        {
          universalIdentifier: 'b7731caf-41fe-41f6-84f2-f10b199eb58f',
          title: 'Cronologia',
          type: 'TIMELINE',
          configuration: { configurationType: 'TIMELINE' }
        }
      ]
    }
  ]
});
