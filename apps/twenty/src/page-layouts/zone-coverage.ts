import {
  ZONE_COVERAGE_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
  ZONE_COVERAGE_UNIVERSAL_IDENTIFIER
} from 'src/constants/zone-coverage';
import { definePageLayout, PageLayoutTabLayoutMode, PageLayoutType } from 'twenty-sdk/define';

export default definePageLayout({
  universalIdentifier: '830b4ec3-213b-4c5f-be12-7ae23010d663',
  name: 'Copertura',
  type: PageLayoutType.RECORD_PAGE,
  objectUniversalIdentifier: ZONE_COVERAGE_UNIVERSAL_IDENTIFIER,
  tabs: [
    {
      universalIdentifier: 'bec46388-a475-4400-9918-de6a35d3b9b7',
      title: 'Dettagli',
      position: 10,
      icon: 'IconHome',
      layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
      widgets: [
        {
          universalIdentifier: '307906be-6382-48df-92a9-7a921c291832',
          title: 'Dettagli',
          type: 'FIELDS',
          configuration: {
            configurationType: 'FIELDS',
            viewUniversalIdentifier: ZONE_COVERAGE_FIELDS_VIEW_UNIVERSAL_IDENTIFIER
          }
        }
      ]
    },
    {
      universalIdentifier: 'e9399d9e-9817-4268-9fe0-0b7d75d00d1f',
      title: 'Cronologia',
      position: 20,
      icon: 'IconTimelineEvent',
      layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
      widgets: [
        {
          universalIdentifier: '4489b900-c3d9-43db-bb7f-687b52d3b07b',
          title: 'Cronologia',
          type: 'TIMELINE',
          configuration: { configurationType: 'TIMELINE' }
        }
      ]
    }
  ]
});
