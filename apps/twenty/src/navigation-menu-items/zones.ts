import { ZONES_FOLDER_UNIVERSAL_IDENTIFIER } from 'src/constants/navigation';
import { defineNavigationMenuItem, NavigationMenuItemType } from 'twenty-sdk/define';

export default defineNavigationMenuItem({
  universalIdentifier: ZONES_FOLDER_UNIVERSAL_IDENTIFIER,
  name: 'Zone',
  icon: 'IconMapPin',
  position: 6,
  type: NavigationMenuItemType.FOLDER
});
