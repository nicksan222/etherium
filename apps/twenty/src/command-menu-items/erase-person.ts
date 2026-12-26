import { ERASE_PERSON_COMPONENT_UNIVERSAL_IDENTIFIER } from 'src/constants/erase-person';
import {
  CommandMenuItemAvailabilityType,
  defineCommandMenuItem,
  numberOfSelectedRecords,
  STANDARD_OBJECT
} from 'twenty-sdk/define';

export default defineCommandMenuItem({
  universalIdentifier: 'a3d0a8cd-4d24-4bea-94ab-daaa7b62390a',
  label: 'Cancella per sempre',
  shortLabel: 'Cancella',
  isPinned: false,
  availabilityType: CommandMenuItemAvailabilityType.RECORD_SELECTION,
  availabilityObjectUniversalIdentifier: STANDARD_OBJECT.person.universalIdentifier,
  conditionalAvailabilityExpression: numberOfSelectedRecords === 1,
  frontComponentUniversalIdentifier: ERASE_PERSON_COMPONENT_UNIVERSAL_IDENTIFIER
});
