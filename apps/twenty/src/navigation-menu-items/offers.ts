import { OFFERS_FOLDER_UNIVERSAL_IDENTIFIER } from 'src/constants/navigation';
import { defineNavigationMenuItem, NavigationMenuItemType } from 'twenty-sdk/define';

export default defineNavigationMenuItem({
  universalIdentifier: OFFERS_FOLDER_UNIVERSAL_IDENTIFIER,
  name: 'Offerte',
  icon: 'IconFileInvoice',
  position: 2,
  type: NavigationMenuItemType.FOLDER
});
