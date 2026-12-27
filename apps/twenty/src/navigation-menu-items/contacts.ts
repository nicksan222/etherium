import { CONTACTS_FOLDER_UNIVERSAL_IDENTIFIER } from 'src/constants/navigation';
import { defineNavigationMenuItem, NavigationMenuItemType } from 'twenty-sdk/define';

export default defineNavigationMenuItem({
  universalIdentifier: CONTACTS_FOLDER_UNIVERSAL_IDENTIFIER,
  name: 'Contatti',
  icon: 'IconMessages',
  position: 5,
  type: NavigationMenuItemType.FOLDER
});
