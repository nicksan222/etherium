import { VENUES_FOLDER_UNIVERSAL_IDENTIFIER } from 'src/constants/navigation';
import { SPACE_CAPACITY_UNIVERSAL_IDENTIFIER } from 'src/constants/space-capacity';
import { defineNavigationMenuItem, NavigationMenuItemType } from 'twenty-sdk/define';

export default defineNavigationMenuItem({
  universalIdentifier: '42793639-bd18-49cc-b621-77ebc8a01d4c',
  name: 'Capienze',
  icon: 'IconUsersGroup',
  position: 2,
  parentUniversalIdentifier: VENUES_FOLDER_UNIVERSAL_IDENTIFIER,
  type: NavigationMenuItemType.OBJECT,
  targetObjectUniversalIdentifier: SPACE_CAPACITY_UNIVERSAL_IDENTIFIER
});
