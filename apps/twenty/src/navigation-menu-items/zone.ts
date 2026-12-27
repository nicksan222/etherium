import { MANAGEMENT_FOLDER_UNIVERSAL_IDENTIFIER } from 'src/constants/navigation';
import { ZONE_UNIVERSAL_IDENTIFIER } from 'src/constants/zone';
import { defineNavigationMenuItem, NavigationMenuItemType } from 'twenty-sdk/define';

export default defineNavigationMenuItem({
  universalIdentifier: '13fe94dc-23ec-4781-ad7c-e803948c5c60',
  name: 'Zone',
  icon: 'IconMapPin',
  position: 4,
  parentUniversalIdentifier: MANAGEMENT_FOLDER_UNIVERSAL_IDENTIFIER,
  type: NavigationMenuItemType.OBJECT,
  targetObjectUniversalIdentifier: ZONE_UNIVERSAL_IDENTIFIER
});
