import { VENUES_FOLDER_UNIVERSAL_IDENTIFIER } from 'src/constants/navigation';
import { VENUE_UNIVERSAL_IDENTIFIER } from 'src/constants/venue';
import { defineNavigationMenuItem, NavigationMenuItemType } from 'twenty-sdk/define';

export default defineNavigationMenuItem({
  universalIdentifier: '4f0ebcb1-f1d4-4be0-ba2d-b8db770513a1',
  name: 'Sedi',
  icon: 'IconBuildingCastle',
  position: 0,
  parentUniversalIdentifier: VENUES_FOLDER_UNIVERSAL_IDENTIFIER,
  type: NavigationMenuItemType.OBJECT,
  targetObjectUniversalIdentifier: VENUE_UNIVERSAL_IDENTIFIER
});
