import { CONTACT_STATUS_OPTIONS } from 'src/constants/contact-status';
import {
  VENUE_CONTACT_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_UNIVERSAL_IDENTIFIER
} from 'src/constants/venue';
import { defineField, FieldType } from 'twenty-sdk/define';

export default defineField({
  objectUniversalIdentifier: VENUE_UNIVERSAL_IDENTIFIER,
  universalIdentifier: VENUE_CONTACT_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
  type: FieldType.SELECT,
  name: 'contactStatus',
  label: 'Contatto',
  description: 'Il rapporto in generale; la risposta per un evento sta nella richiesta',
  icon: 'IconAddressBook',
  options: CONTACT_STATUS_OPTIONS,
  defaultValue: "'TO_CONTACT'"
});
