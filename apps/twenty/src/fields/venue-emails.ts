import {
  VENUE_EMAILS_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_UNIVERSAL_IDENTIFIER
} from 'src/constants/venue';
import { defineField, FieldType } from 'twenty-sdk/define';

export default defineField({
  objectUniversalIdentifier: VENUE_UNIVERSAL_IDENTIFIER,
  universalIdentifier: VENUE_EMAILS_FIELD_UNIVERSAL_IDENTIFIER,
  type: FieldType.EMAILS,
  name: 'emails',
  label: 'Email della sede',
  icon: 'IconMail'
});
