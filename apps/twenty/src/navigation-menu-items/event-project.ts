import { EVENT_PROJECT_UNIVERSAL_IDENTIFIER } from 'src/constants/event-project';
import { EVENTS_FOLDER_UNIVERSAL_IDENTIFIER } from 'src/constants/navigation';
import { defineNavigationMenuItem, NavigationMenuItemType } from 'twenty-sdk/define';

export default defineNavigationMenuItem({
  universalIdentifier: '5b759c25-9365-46c3-8ea5-22ebce237117',
  name: 'Eventi',
  icon: 'IconCalendarEvent',
  position: 0,
  parentUniversalIdentifier: EVENTS_FOLDER_UNIVERSAL_IDENTIFIER,
  type: NavigationMenuItemType.OBJECT,
  targetObjectUniversalIdentifier: EVENT_PROJECT_UNIVERSAL_IDENTIFIER
});
