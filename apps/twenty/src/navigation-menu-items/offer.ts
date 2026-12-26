import { OFFER_UNIVERSAL_IDENTIFIER } from 'src/constants/offer';
import { defineNavigationMenuItem, NavigationMenuItemType } from 'twenty-sdk/define';

export default defineNavigationMenuItem({
  universalIdentifier: '520d428c-95dc-4ce4-ad2b-15e6aa8955df',
  name: 'Offerte',
  icon: 'IconFileInvoice',
  position: 2,
  type: NavigationMenuItemType.OBJECT,
  targetObjectUniversalIdentifier: OFFER_UNIVERSAL_IDENTIFIER
});
