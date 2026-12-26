import { EVENT_EMAILS_COMPONENT_UNIVERSAL_IDENTIFIER } from 'src/constants/event-emails';
import { EVENT_PROJECT_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER } from 'src/constants/event-project';
import { definePageLayoutTab, PageLayoutTabLayoutMode } from 'twenty-sdk/define';

export default definePageLayoutTab({
  universalIdentifier: '18212f3c-aeca-454f-a08b-625ff02fcc15',
  pageLayoutUniversalIdentifier: EVENT_PROJECT_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER,
  title: 'Email',
  position: 16,
  icon: 'IconMail',
  layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
  widgets: [
    {
      universalIdentifier: '55bab88e-dd23-4cd2-8fb3-babc0d6a2385',
      title: 'Email',
      type: 'FRONT_COMPONENT',
      configuration: {
        configurationType: 'FRONT_COMPONENT',
        frontComponentUniversalIdentifier: EVENT_EMAILS_COMPONENT_UNIVERSAL_IDENTIFIER
      }
    }
  ]
});
