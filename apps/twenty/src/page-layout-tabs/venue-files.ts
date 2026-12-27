import { VENUE_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER } from 'src/constants/venue';
import { definePageLayoutTab, PageLayoutTabLayoutMode } from 'twenty-sdk/define';

export default definePageLayoutTab({
  universalIdentifier: 'c437006a-8cab-42c7-a723-fe674a72ab15',
  pageLayoutUniversalIdentifier: VENUE_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER,
  title: 'File',
  position: 19,
  icon: 'IconPaperclip',
  layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
  widgets: [
    {
      universalIdentifier: '0e2e1b3e-5d86-4730-88df-26e632af10bd',
      title: 'File',
      type: 'FILES',
      configuration: { configurationType: 'FILES' }
    }
  ]
});
