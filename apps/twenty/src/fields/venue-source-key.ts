import {
  VENUE_SOURCE_KEY_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_UNIVERSAL_IDENTIFIER
} from 'src/constants/venue';
import { defineField, FieldType } from 'twenty-sdk/define';

export default defineField({
  objectUniversalIdentifier: VENUE_UNIVERSAL_IDENTIFIER,
  universalIdentifier: VENUE_SOURCE_KEY_FIELD_UNIVERSAL_IDENTIFIER,
  type: FieldType.TEXT,
  name: 'sourceKey',
  label: 'Chiave di origine',
  description: 'Impedisce di aggiungere due volte la stessa sede',
  icon: 'IconKey',
  isUIEditable: false
});
