import { OPPORTUNITY_EXPECTED_GUESTS_FIELD_UNIVERSAL_IDENTIFIER } from 'src/constants/opportunity';
import { defineField, FieldType, STANDARD_OBJECT } from 'twenty-sdk/define';

export default defineField({
  objectUniversalIdentifier: STANDARD_OBJECT.opportunity.universalIdentifier,
  universalIdentifier: OPPORTUNITY_EXPECTED_GUESTS_FIELD_UNIVERSAL_IDENTIFIER,
  type: FieldType.NUMBER,
  name: 'expectedGuests',
  label: 'Ospiti previsti',
  icon: 'IconUsers'
});
