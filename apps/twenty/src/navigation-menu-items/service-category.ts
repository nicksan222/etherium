import { MANAGEMENT_FOLDER_UNIVERSAL_IDENTIFIER } from 'src/constants/navigation';
import { SERVICE_CATEGORY_UNIVERSAL_IDENTIFIER } from 'src/constants/service-category';
import { defineNavigationMenuItem, NavigationMenuItemType } from 'twenty-sdk/define';

export default defineNavigationMenuItem({
  universalIdentifier: 'f8ad5064-4edc-4c27-8e42-2987d7f9157a',
  name: 'Categorie di servizio',
  icon: 'IconCategory',
  position: 3,
  parentUniversalIdentifier: MANAGEMENT_FOLDER_UNIVERSAL_IDENTIFIER,
  type: NavigationMenuItemType.OBJECT,
  targetObjectUniversalIdentifier: SERVICE_CATEGORY_UNIVERSAL_IDENTIFIER
});
