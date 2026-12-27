import { SUPPLIERS_FOLDER_UNIVERSAL_IDENTIFIER } from 'src/constants/navigation';
import { SUPPLIER_UNIVERSAL_IDENTIFIER } from 'src/constants/supplier';
import { defineNavigationMenuItem, NavigationMenuItemType } from 'twenty-sdk/define';

export default defineNavigationMenuItem({
  universalIdentifier: 'e2e64da6-5815-4f8f-a650-bd7f2712d4d7',
  name: 'Fornitori',
  icon: 'IconTruckDelivery',
  position: 0,
  parentUniversalIdentifier: SUPPLIERS_FOLDER_UNIVERSAL_IDENTIFIER,
  type: NavigationMenuItemType.OBJECT,
  targetObjectUniversalIdentifier: SUPPLIER_UNIVERSAL_IDENTIFIER
});
