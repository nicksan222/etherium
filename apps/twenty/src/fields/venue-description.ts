import {
  VENUE_DESCRIPTION_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_UNIVERSAL_IDENTIFIER
} from 'src/constants/venue';
import { defineField, FieldType } from 'twenty-sdk/define';

export default defineField({
  objectUniversalIdentifier: VENUE_UNIVERSAL_IDENTIFIER,
  universalIdentifier: VENUE_DESCRIPTION_FIELD_UNIVERSAL_IDENTIFIER,
  type: FieldType.TEXT,
  name: 'description',
  label: 'Descrizione',
  icon: 'IconFileText',
  universalSettings: { displayedMaxRows: 5 }
});
