import { OFFERS_FOLDER_UNIVERSAL_IDENTIFIER } from 'src/constants/navigation';
import { SENT_OFFER_UNIVERSAL_IDENTIFIER } from 'src/constants/sent-offer';
import { defineNavigationMenuItem, NavigationMenuItemType } from 'twenty-sdk/define';

export default defineNavigationMenuItem({
  universalIdentifier: '7f4eebbc-b811-4a35-a0c9-f5facd5b010a',
  name: 'Offerte inviate',
  icon: 'IconMailForward',
  position: 2,
  parentUniversalIdentifier: OFFERS_FOLDER_UNIVERSAL_IDENTIFIER,
  type: NavigationMenuItemType.OBJECT,
  targetObjectUniversalIdentifier: SENT_OFFER_UNIVERSAL_IDENTIFIER
});
