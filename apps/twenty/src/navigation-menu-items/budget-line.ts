import { BUDGET_LINE_UNIVERSAL_IDENTIFIER } from 'src/constants/budget-line';
import { EVENTS_FOLDER_UNIVERSAL_IDENTIFIER } from 'src/constants/navigation';
import { defineNavigationMenuItem, NavigationMenuItemType } from 'twenty-sdk/define';

export default defineNavigationMenuItem({
  universalIdentifier: 'a18960d1-2219-4210-b8a2-92b057c839d8',
  name: 'Voci di budget',
  icon: 'IconReceipt',
  position: 3,
  parentUniversalIdentifier: EVENTS_FOLDER_UNIVERSAL_IDENTIFIER,
  type: NavigationMenuItemType.OBJECT,
  targetObjectUniversalIdentifier: BUDGET_LINE_UNIVERSAL_IDENTIFIER
});
