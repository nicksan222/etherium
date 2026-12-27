import {
  SUPPLIER_EMAILS_COMPONENT_UNIVERSAL_IDENTIFIER,
  SUPPLIER_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER
} from 'src/constants/supplier';
import { definePageLayoutTab, PageLayoutTabLayoutMode } from 'twenty-sdk/define';

export default definePageLayoutTab({
  universalIdentifier: '01814a65-1d10-4e5c-8492-0d2a4b864a78',
  pageLayoutUniversalIdentifier: SUPPLIER_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER,
  title: 'Email',
  position: 13,
  icon: 'IconMail',
  layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
  widgets: [
    {
      universalIdentifier: 'b4bfc0c0-9c78-4f45-9432-c39887a88f74',
      title: 'Email',
      type: 'FRONT_COMPONENT',
      configuration: {
        configurationType: 'FRONT_COMPONENT',
        frontComponentUniversalIdentifier: SUPPLIER_EMAILS_COMPONENT_UNIVERSAL_IDENTIFIER
      }
    }
  ]
});
