import { EVENTS_FOLDER_UNIVERSAL_IDENTIFIER } from 'src/constants/navigation';
import { TEMPLATE_ITEM_UNIVERSAL_IDENTIFIER } from 'src/constants/template-item';
import { defineNavigationMenuItem, NavigationMenuItemType } from 'twenty-sdk/define';

export default defineNavigationMenuItem({
  universalIdentifier: '888a6f03-e007-4926-a90e-010063e5bb89',
  name: 'Voci dei modelli',
  icon: 'IconListDetails',
  position: 5,
  parentUniversalIdentifier: EVENTS_FOLDER_UNIVERSAL_IDENTIFIER,
  type: NavigationMenuItemType.OBJECT,
  targetObjectUniversalIdentifier: TEMPLATE_ITEM_UNIVERSAL_IDENTIFIER
});
