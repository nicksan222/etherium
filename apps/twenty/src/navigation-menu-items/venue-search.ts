import { VENUES_FOLDER_UNIVERSAL_IDENTIFIER } from 'src/constants/navigation';
import { VENUE_SEARCH_UNIVERSAL_IDENTIFIER } from 'src/constants/venue-search';
import { defineNavigationMenuItem, NavigationMenuItemType } from 'twenty-sdk/define';

export default defineNavigationMenuItem({
  universalIdentifier: '84e8f0ca-15ec-4509-b791-9eb5a25f0270',
  name: 'Ricerche sedi',
  icon: 'IconWorldSearch',
  position: 3,
  parentUniversalIdentifier: VENUES_FOLDER_UNIVERSAL_IDENTIFIER,
  type: NavigationMenuItemType.OBJECT,
  targetObjectUniversalIdentifier: VENUE_SEARCH_UNIVERSAL_IDENTIFIER
});
