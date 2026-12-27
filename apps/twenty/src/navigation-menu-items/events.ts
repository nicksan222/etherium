import { EVENTS_FOLDER_UNIVERSAL_IDENTIFIER } from 'src/constants/navigation';
import { defineNavigationMenuItem, NavigationMenuItemType } from 'twenty-sdk/define';

export default defineNavigationMenuItem({
  universalIdentifier: EVENTS_FOLDER_UNIVERSAL_IDENTIFIER,
  name: 'Eventi',
  icon: 'IconCalendarEvent',
  position: 1,
  type: NavigationMenuItemType.FOLDER
});
