import { ACTION_LOG_UNIVERSAL_IDENTIFIER } from 'src/constants/action-log';
import { defineNavigationMenuItem, NavigationMenuItemType } from 'twenty-sdk/define';

export default defineNavigationMenuItem({
  universalIdentifier: 'c91e4d18-bc9d-4cb0-ab58-503c68bf5c0e',
  name: 'Registro azioni',
  icon: 'IconListCheck',
  position: 90,
  type: NavigationMenuItemType.OBJECT,
  targetObjectUniversalIdentifier: ACTION_LOG_UNIVERSAL_IDENTIFIER
});
