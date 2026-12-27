import {
  SUPPLIER_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
  SUPPLIER_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER,
  SUPPLIER_UNIVERSAL_IDENTIFIER
} from 'src/constants/supplier';
import { definePageLayout, PageLayoutTabLayoutMode, PageLayoutType } from 'twenty-sdk/define';

export default definePageLayout({
  universalIdentifier: SUPPLIER_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER,
  name: 'Fornitore',
  type: PageLayoutType.RECORD_PAGE,
  objectUniversalIdentifier: SUPPLIER_UNIVERSAL_IDENTIFIER,
  tabs: [
    {
      universalIdentifier: 'a0d71445-617e-4bb5-8c10-eb5b3f266a4c',
      title: 'Dettagli',
      position: 10,
      icon: 'IconHome',
      layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
      widgets: [
        {
          universalIdentifier: '5dfbcbc5-79f6-4bc3-980d-6efa7b94c6cf',
          title: 'Dettagli',
          type: 'FIELDS',
          configuration: {
            configurationType: 'FIELDS',
            viewUniversalIdentifier: SUPPLIER_FIELDS_VIEW_UNIVERSAL_IDENTIFIER
          }
        }
      ]
    },
    {
      universalIdentifier: 'c029ae9a-4288-43f2-9366-cace58e64ab8',
      title: 'Note',
      position: 18,
      icon: 'IconNotes',
      layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
      widgets: [
        {
          universalIdentifier: 'd2d44b8c-34f7-4af8-9d4e-1841e070a04b',
          title: 'Note',
          type: 'NOTES',
          configuration: { configurationType: 'NOTES' }
        }
      ]
    },
    {
      universalIdentifier: '2469e415-f68e-4f13-aff5-5c71d1a6ad08',
      title: 'File',
      position: 19,
      icon: 'IconPaperclip',
      layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
      widgets: [
        {
          universalIdentifier: '06c0ec36-f1e8-4b88-9b4d-b2715876c1de',
          title: 'File',
          type: 'FILES',
          configuration: { configurationType: 'FILES' }
        }
      ]
    },
    {
      universalIdentifier: '7ea4aeee-c0de-42fa-82e0-41cba92f5d21',
      title: 'Cronologia',
      position: 20,
      icon: 'IconTimelineEvent',
      layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
      widgets: [
        {
          universalIdentifier: '32e3a741-10e2-42fd-9721-2ec2d7488fce',
          title: 'Cronologia',
          type: 'TIMELINE',
          configuration: { configurationType: 'TIMELINE' }
        }
      ]
    }
  ]
});
