import {
  APPROVAL_UNIVERSAL_IDENTIFIER,
  APPROVE_COMPONENT_UNIVERSAL_IDENTIFIER
} from 'src/constants/approval';
import {
  CommandMenuItemAvailabilityType,
  defineCommandMenuItem,
  numberOfSelectedRecords
} from 'twenty-sdk/define';

export default defineCommandMenuItem({
  universalIdentifier: 'f74cd6a8-94c7-4a87-a42e-e6e2dc5a963b',
  label: 'Approva',
  shortLabel: 'Approva',
  isPinned: true,
  availabilityType: CommandMenuItemAvailabilityType.RECORD_SELECTION,
  availabilityObjectUniversalIdentifier: APPROVAL_UNIVERSAL_IDENTIFIER,
  conditionalAvailabilityExpression: numberOfSelectedRecords === 1,
  frontComponentUniversalIdentifier: APPROVE_COMPONENT_UNIVERSAL_IDENTIFIER
});
