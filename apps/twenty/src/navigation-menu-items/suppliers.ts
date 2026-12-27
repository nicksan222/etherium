import { SUPPLIERS_FOLDER_UNIVERSAL_IDENTIFIER } from 'src/constants/navigation';
import { defineNavigationMenuItem, NavigationMenuItemType } from 'twenty-sdk/define';

export default defineNavigationMenuItem({
  universalIdentifier: SUPPLIERS_FOLDER_UNIVERSAL_IDENTIFIER,
  name: 'Fornitori',
  icon: 'IconTruckDelivery',
  position: 4,
  type: NavigationMenuItemType.FOLDER
});
