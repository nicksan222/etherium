import { ZONES_FOLDER_UNIVERSAL_IDENTIFIER } from 'src/constants/navigation';
import { ZONE_COVERAGE_UNIVERSAL_IDENTIFIER } from 'src/constants/zone-coverage';
import { defineNavigationMenuItem, NavigationMenuItemType } from 'twenty-sdk/define';

export default defineNavigationMenuItem({
  universalIdentifier: '4a02d5ae-21c7-422a-ab13-886c4fbfcdd2',
  name: 'Coperture',
  icon: 'IconMapPins',
  position: 1,
  parentUniversalIdentifier: ZONES_FOLDER_UNIVERSAL_IDENTIFIER,
  type: NavigationMenuItemType.OBJECT,
  targetObjectUniversalIdentifier: ZONE_COVERAGE_UNIVERSAL_IDENTIFIER
});
