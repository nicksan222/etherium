import { MANAGEMENT_FOLDER_UNIVERSAL_IDENTIFIER } from 'src/constants/navigation';
import { defineNavigationMenuItem, NavigationMenuItemType } from 'twenty-sdk/define';

export default defineNavigationMenuItem({
  universalIdentifier: MANAGEMENT_FOLDER_UNIVERSAL_IDENTIFIER,
  name: 'Gestione',
  icon: 'IconFolder',
  position: 4,
  type: NavigationMenuItemType.FOLDER
});
