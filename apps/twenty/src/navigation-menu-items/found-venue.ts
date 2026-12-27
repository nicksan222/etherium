import { FOUND_VENUE_UNIVERSAL_IDENTIFIER } from 'src/constants/found-venue';
import { VENUES_FOLDER_UNIVERSAL_IDENTIFIER } from 'src/constants/navigation';
import { defineNavigationMenuItem, NavigationMenuItemType } from 'twenty-sdk/define';

export default defineNavigationMenuItem({
  universalIdentifier: '25882aa5-fc0b-4463-a8a2-126a58839d10',
  name: 'Sedi trovate',
  icon: 'IconMapSearch',
  position: 4,
  parentUniversalIdentifier: VENUES_FOLDER_UNIVERSAL_IDENTIFIER,
  type: NavigationMenuItemType.OBJECT,
  targetObjectUniversalIdentifier: FOUND_VENUE_UNIVERSAL_IDENTIFIER
});
