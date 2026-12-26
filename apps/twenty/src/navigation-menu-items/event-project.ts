import { EVENT_PROJECT_UNIVERSAL_IDENTIFIER } from 'src/constants/event-project';
import { defineNavigationMenuItem, NavigationMenuItemType } from 'twenty-sdk/define';

export default defineNavigationMenuItem({
  universalIdentifier: '5b759c25-9365-46c3-8ea5-22ebce237117',
  name: 'Eventi',
  icon: 'IconCalendarEvent',
  position: 1,
  type: NavigationMenuItemType.OBJECT,
  targetObjectUniversalIdentifier: EVENT_PROJECT_UNIVERSAL_IDENTIFIER
});
