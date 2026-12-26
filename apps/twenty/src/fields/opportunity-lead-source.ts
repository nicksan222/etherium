import { OPPORTUNITY_LEAD_SOURCE_FIELD_UNIVERSAL_IDENTIFIER } from 'src/constants/opportunity';
import { defineField, FieldType, STANDARD_OBJECT } from 'twenty-sdk/define';

export default defineField({
  objectUniversalIdentifier: STANDARD_OBJECT.opportunity.universalIdentifier,
  universalIdentifier: OPPORTUNITY_LEAD_SOURCE_FIELD_UNIVERSAL_IDENTIFIER,
  type: FieldType.SELECT,
  name: 'leadSource',
  label: 'Canale',
  icon: 'IconRoute',
  options: [
    { value: 'EMAIL', label: 'Email', color: 'gray', position: 0 },
    { value: 'WEBSITE', label: 'Sito', color: 'blue', position: 1 },
    { value: 'PHONE', label: 'Telefono', color: 'green', position: 2 },
    { value: 'REFERRAL', label: 'Passaparola', color: 'orange', position: 3 },
    { value: 'SOCIAL', label: 'Social', color: 'red', position: 4 },
    { value: 'FAIR', label: 'Fiera', color: 'purple', position: 5 },
    { value: 'OTHER', label: 'Altro', color: 'gray', position: 6 }
  ]
});
