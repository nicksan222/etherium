import { EVENT_REQUEST_UNIVERSAL_IDENTIFIER } from 'src/constants/event-request';
import { CONTACTS_FOLDER_UNIVERSAL_IDENTIFIER } from 'src/constants/navigation';
import { defineNavigationMenuItem, NavigationMenuItemType } from 'twenty-sdk/define';

export default defineNavigationMenuItem({
  universalIdentifier: 'c59794ea-1aff-4232-b6cc-109c3ed56ffb',
  name: 'Richieste',
  icon: 'IconMessageQuestion',
  position: 0,
  parentUniversalIdentifier: CONTACTS_FOLDER_UNIVERSAL_IDENTIFIER,
  type: NavigationMenuItemType.OBJECT,
  targetObjectUniversalIdentifier: EVENT_REQUEST_UNIVERSAL_IDENTIFIER
});
