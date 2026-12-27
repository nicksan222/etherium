import { INTERACTION_UNIVERSAL_IDENTIFIER } from 'src/constants/interaction';
import { CONTACTS_FOLDER_UNIVERSAL_IDENTIFIER } from 'src/constants/navigation';
import { defineNavigationMenuItem, NavigationMenuItemType } from 'twenty-sdk/define';

export default defineNavigationMenuItem({
  universalIdentifier: '9da509fc-9cb6-4e6d-a8da-8bfd4bbf03fc',
  name: 'Interazioni',
  icon: 'IconMessages',
  position: 1,
  parentUniversalIdentifier: CONTACTS_FOLDER_UNIVERSAL_IDENTIFIER,
  type: NavigationMenuItemType.OBJECT,
  targetObjectUniversalIdentifier: INTERACTION_UNIVERSAL_IDENTIFIER
});
