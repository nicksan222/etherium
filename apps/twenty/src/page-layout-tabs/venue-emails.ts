import {
  VENUE_EMAILS_COMPONENT_UNIVERSAL_IDENTIFIER,
  VENUE_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER
} from 'src/constants/venue';
import { definePageLayoutTab, PageLayoutTabLayoutMode } from 'twenty-sdk/define';

export default definePageLayoutTab({
  universalIdentifier: 'e238dfcc-e9c4-4f1d-9f03-4f71063fe5f7',
  pageLayoutUniversalIdentifier: VENUE_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER,
  title: 'Email',
  position: 15,
  icon: 'IconMail',
  layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
  widgets: [
    {
      universalIdentifier: '59d6491a-d01b-4379-837b-6e642785eb9e',
      title: 'Email',
      type: 'FRONT_COMPONENT',
      configuration: {
        configurationType: 'FRONT_COMPONENT',
        frontComponentUniversalIdentifier: VENUE_EMAILS_COMPONENT_UNIVERSAL_IDENTIFIER
      }
    }
  ]
});
