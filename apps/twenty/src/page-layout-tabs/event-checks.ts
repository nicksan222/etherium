import { EVENT_CHECKS_COMPONENT_UNIVERSAL_IDENTIFIER } from 'src/constants/event-checks';
import { EVENT_PROJECT_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER } from 'src/constants/event-project';
import { definePageLayoutTab, PageLayoutTabLayoutMode } from 'twenty-sdk/define';

export default definePageLayoutTab({
  universalIdentifier: '0d46f978-d82e-4944-995a-d67ca23ae2ad',
  pageLayoutUniversalIdentifier: EVENT_PROJECT_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER,
  title: 'Controlli',
  position: 12,
  icon: 'IconAlertTriangle',
  layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
  widgets: [
    {
      universalIdentifier: 'aec7e72b-851d-407b-858e-796fa30a4f3c',
      title: 'Controlli',
      type: 'FRONT_COMPONENT',
      configuration: {
        configurationType: 'FRONT_COMPONENT',
        frontComponentUniversalIdentifier: EVENT_CHECKS_COMPONENT_UNIVERSAL_IDENTIFIER
      }
    }
  ]
});
