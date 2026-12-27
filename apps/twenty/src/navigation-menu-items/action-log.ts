import { ACTION_LOG_UNIVERSAL_IDENTIFIER } from 'src/constants/action-log';
import { MANAGEMENT_FOLDER_UNIVERSAL_IDENTIFIER } from 'src/constants/navigation';
import { defineNavigationMenuItem, NavigationMenuItemType } from 'twenty-sdk/define';

export default defineNavigationMenuItem({
  universalIdentifier: 'c91e4d18-bc9d-4cb0-ab58-503c68bf5c0e',
  name: 'Registro azioni',
  icon: 'IconListCheck',
  position: 2,
  parentUniversalIdentifier: MANAGEMENT_FOLDER_UNIVERSAL_IDENTIFIER,
  type: NavigationMenuItemType.OBJECT,
  targetObjectUniversalIdentifier: ACTION_LOG_UNIVERSAL_IDENTIFIER
});
