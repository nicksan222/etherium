import { CONTACTS_FOLDER_UNIVERSAL_IDENTIFIER } from 'src/constants/navigation';
import { INVITATION_LIST_VIEW_UNIVERSAL_IDENTIFIER } from 'src/constants/person';
import { defineNavigationMenuItem, NavigationMenuItemType } from 'twenty-sdk/define';

export default defineNavigationMenuItem({
  universalIdentifier: '7c438a46-ff0f-4340-ab10-760a058eef94',
  name: 'Iscritti dal sito',
  icon: 'IconMailHeart',
  position: 2,
  parentUniversalIdentifier: CONTACTS_FOLDER_UNIVERSAL_IDENTIFIER,
  type: NavigationMenuItemType.VIEW,
  viewUniversalIdentifier: INVITATION_LIST_VIEW_UNIVERSAL_IDENTIFIER
});
