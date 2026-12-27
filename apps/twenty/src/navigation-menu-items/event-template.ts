import { EVENT_TEMPLATE_UNIVERSAL_IDENTIFIER } from 'src/constants/event-template';
import { MANAGEMENT_FOLDER_UNIVERSAL_IDENTIFIER } from 'src/constants/navigation';
import { defineNavigationMenuItem, NavigationMenuItemType } from 'twenty-sdk/define';

export default defineNavigationMenuItem({
  universalIdentifier: 'bce92753-11ab-4636-bfe2-870c3a1014ee',
  name: 'Modelli di evento',
  icon: 'IconTemplate',
  position: 0,
  parentUniversalIdentifier: MANAGEMENT_FOLDER_UNIVERSAL_IDENTIFIER,
  type: NavigationMenuItemType.OBJECT,
  targetObjectUniversalIdentifier: EVENT_TEMPLATE_UNIVERSAL_IDENTIFIER
});
