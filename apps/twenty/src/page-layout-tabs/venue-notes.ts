import { VENUE_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER } from 'src/constants/venue';
import { definePageLayoutTab, PageLayoutTabLayoutMode } from 'twenty-sdk/define';

export default definePageLayoutTab({
  universalIdentifier: 'e256fafa-ca5f-4df1-b143-c2f49e6eab31',
  pageLayoutUniversalIdentifier: VENUE_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER,
  title: 'Note',
  position: 18,
  icon: 'IconNotes',
  layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
  widgets: [
    {
      universalIdentifier: 'af4af07c-dd30-4f56-a0ba-7f457c6d603f',
      title: 'Note',
      type: 'NOTES',
      configuration: { configurationType: 'NOTES' }
    }
  ]
});
