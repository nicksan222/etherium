import { EVENT_SESSION_UNIVERSAL_IDENTIFIER } from 'src/constants/event-session';
import { EVENTS_FOLDER_UNIVERSAL_IDENTIFIER } from 'src/constants/navigation';
import { defineNavigationMenuItem, NavigationMenuItemType } from 'twenty-sdk/define';

export default defineNavigationMenuItem({
  universalIdentifier: '91ad19be-e3df-4f4e-bf37-0ddcf273d6e1',
  name: 'Sessioni',
  icon: 'IconClock',
  position: 1,
  parentUniversalIdentifier: EVENTS_FOLDER_UNIVERSAL_IDENTIFIER,
  type: NavigationMenuItemType.OBJECT,
  targetObjectUniversalIdentifier: EVENT_SESSION_UNIVERSAL_IDENTIFIER
});
