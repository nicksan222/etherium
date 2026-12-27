import {
  VENUE_PHONES_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_UNIVERSAL_IDENTIFIER
} from 'src/constants/venue';
import { defineField, FieldType } from 'twenty-sdk/define';

export default defineField({
  objectUniversalIdentifier: VENUE_UNIVERSAL_IDENTIFIER,
  universalIdentifier: VENUE_PHONES_FIELD_UNIVERSAL_IDENTIFIER,
  type: FieldType.PHONES,
  name: 'phones',
  label: 'Telefono della sede',
  icon: 'IconPhone'
});
