import { OFFERS_FOLDER_UNIVERSAL_IDENTIFIER } from 'src/constants/navigation';
import { OFFER_MARGIN_UNIVERSAL_IDENTIFIER } from 'src/constants/offer-margin';
import { defineNavigationMenuItem, NavigationMenuItemType } from 'twenty-sdk/define';

export default defineNavigationMenuItem({
  universalIdentifier: '6f8e161b-e7fe-4b42-a203-f410496146f3',
  name: 'Margini delle offerte',
  icon: 'IconChartPie',
  position: 3,
  parentUniversalIdentifier: OFFERS_FOLDER_UNIVERSAL_IDENTIFIER,
  type: NavigationMenuItemType.OBJECT,
  targetObjectUniversalIdentifier: OFFER_MARGIN_UNIVERSAL_IDENTIFIER
});
