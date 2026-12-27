import { EVENT_ROLE_UNIVERSAL_IDENTIFIER } from 'src/constants/event-role';
import { EVENTS_FOLDER_UNIVERSAL_IDENTIFIER } from 'src/constants/navigation';
import { defineNavigationMenuItem, NavigationMenuItemType } from 'twenty-sdk/define';

export default defineNavigationMenuItem({
  universalIdentifier: '36e1893c-e190-47d3-8b84-db787ee4e4cc',
  name: 'Ruoli negli eventi',
  icon: 'IconUserStar',
  position: 2,
  parentUniversalIdentifier: EVENTS_FOLDER_UNIVERSAL_IDENTIFIER,
  type: NavigationMenuItemType.OBJECT,
  targetObjectUniversalIdentifier: EVENT_ROLE_UNIVERSAL_IDENTIFIER
});
