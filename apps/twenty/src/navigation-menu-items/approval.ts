import { APPROVAL_UNIVERSAL_IDENTIFIER } from 'src/constants/approval';
import { defineNavigationMenuItem, NavigationMenuItemType } from 'twenty-sdk/define';

export default defineNavigationMenuItem({
  universalIdentifier: '691b431c-7c35-4ae9-9793-09c0e4374ead',
  name: 'Approvazioni',
  icon: 'IconChecklist',
  position: 5,
  type: NavigationMenuItemType.OBJECT,
  targetObjectUniversalIdentifier: APPROVAL_UNIVERSAL_IDENTIFIER
});
