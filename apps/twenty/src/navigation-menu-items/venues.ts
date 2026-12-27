import { VENUES_FOLDER_UNIVERSAL_IDENTIFIER } from 'src/constants/navigation';
import { defineNavigationMenuItem, NavigationMenuItemType } from 'twenty-sdk/define';

export default defineNavigationMenuItem({
  universalIdentifier: VENUES_FOLDER_UNIVERSAL_IDENTIFIER,
  name: 'Sedi',
  icon: 'IconBuildingCastle',
  position: 3,
  type: NavigationMenuItemType.FOLDER
});
