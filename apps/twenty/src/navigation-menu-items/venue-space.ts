import { VENUES_FOLDER_UNIVERSAL_IDENTIFIER } from 'src/constants/navigation';
import { VENUE_SPACE_UNIVERSAL_IDENTIFIER } from 'src/constants/venue-space';
import { defineNavigationMenuItem, NavigationMenuItemType } from 'twenty-sdk/define';

export default defineNavigationMenuItem({
  universalIdentifier: '4b63979e-0ac3-4437-8813-56815d332fa2',
  name: 'Spazi',
  icon: 'IconDoor',
  position: 1,
  parentUniversalIdentifier: VENUES_FOLDER_UNIVERSAL_IDENTIFIER,
  type: NavigationMenuItemType.OBJECT,
  targetObjectUniversalIdentifier: VENUE_SPACE_UNIVERSAL_IDENTIFIER
});
