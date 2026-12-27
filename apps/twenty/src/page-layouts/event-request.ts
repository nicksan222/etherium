import {
  EVENT_REQUEST_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER,
  EVENT_REQUEST_UNIVERSAL_IDENTIFIER
} from 'src/constants/event-request';
import { definePageLayout, PageLayoutTabLayoutMode, PageLayoutType } from 'twenty-sdk/define';

export default definePageLayout({
  universalIdentifier: EVENT_REQUEST_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER,
  name: 'Richiesta',
  type: PageLayoutType.RECORD_PAGE,
  objectUniversalIdentifier: EVENT_REQUEST_UNIVERSAL_IDENTIFIER,
  tabs: [
    {
      universalIdentifier: '2eb1172f-7fa1-48d6-9718-fa0bd386e6ac',
      title: 'Dettagli',
      position: 10,
      icon: 'IconHome',
      layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
      widgets: [
        {
          universalIdentifier: 'bf5e229f-af47-40fe-ae49-c4e51a4bbdf4',
          title: 'Dettagli',
          type: 'FIELDS',
          configuration: {
            configurationType: 'FIELDS',
            viewUniversalIdentifier: EVENT_REQUEST_FIELDS_VIEW_UNIVERSAL_IDENTIFIER
          }
        }
      ]
    },
    {
      universalIdentifier: 'eba521a2-dee4-41a9-9352-f9534ab7ddec',
      title: 'Note',
      position: 18,
      icon: 'IconNotes',
      layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
      widgets: [
        {
          universalIdentifier: 'aaebd7ea-5d0c-404f-bd19-2346bd3e3819',
          title: 'Note',
          type: 'NOTES',
          configuration: { configurationType: 'NOTES' }
        }
      ]
    },
    {
      universalIdentifier: 'fb51b3f7-dd95-4968-ae44-18e5bbea6b8c',
      title: 'File',
      position: 19,
      icon: 'IconPaperclip',
      layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
      widgets: [
        {
          universalIdentifier: 'c7bbcc27-7300-4418-8922-aaff6560b926',
          title: 'File',
          type: 'FILES',
          configuration: { configurationType: 'FILES' }
        }
      ]
    },
    {
      universalIdentifier: '4959c7bb-712b-4add-aa18-8035a5d25e7e',
      title: 'Cronologia',
      position: 20,
      icon: 'IconTimelineEvent',
      layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
      widgets: [
        {
          universalIdentifier: 'a0164769-16d7-45e1-b5cc-d98c3621834a',
          title: 'Cronologia',
          type: 'TIMELINE',
          configuration: { configurationType: 'TIMELINE' }
        }
      ]
    }
  ]
});
