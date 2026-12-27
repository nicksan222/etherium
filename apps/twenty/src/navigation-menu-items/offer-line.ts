import { OFFERS_FOLDER_UNIVERSAL_IDENTIFIER } from 'src/constants/navigation';
import { OFFER_LINE_UNIVERSAL_IDENTIFIER } from 'src/constants/offer-line';
import { defineNavigationMenuItem, NavigationMenuItemType } from 'twenty-sdk/define';

export default defineNavigationMenuItem({
  universalIdentifier: '6cccc1dc-cea3-4fe6-b017-343604aaf599',
  name: 'Righe delle offerte',
  icon: 'IconList',
  position: 1,
  parentUniversalIdentifier: OFFERS_FOLDER_UNIVERSAL_IDENTIFIER,
  type: NavigationMenuItemType.OBJECT,
  targetObjectUniversalIdentifier: OFFER_LINE_UNIVERSAL_IDENTIFIER
});
