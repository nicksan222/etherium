import { OPPORTUNITY_SOURCE_KEY_FIELD_UNIVERSAL_IDENTIFIER } from 'src/constants/opportunity';
import { defineField, FieldType, STANDARD_OBJECT } from 'twenty-sdk/define';

export default defineField({
  objectUniversalIdentifier: STANDARD_OBJECT.opportunity.universalIdentifier,
  universalIdentifier: OPPORTUNITY_SOURCE_KEY_FIELD_UNIVERSAL_IDENTIFIER,
  type: FieldType.TEXT,
  name: 'sourceKey',
  label: 'Chiave di origine',
  description: 'Una sola trattativa per ogni email',
  icon: 'IconKey',
  isUnique: true,
  isUIEditable: false
});
