import { CREATE_OPPORTUNITY_FROM_EMAIL_COMPONENT_UNIVERSAL_IDENTIFIER } from 'src/constants/create-opportunity-from-email';
import {
  CommandMenuItemAvailabilityType,
  defineCommandMenuItem,
  numberOfSelectedRecords,
  STANDARD_OBJECT
} from 'twenty-sdk/define';

export default defineCommandMenuItem({
  universalIdentifier: '91d9ef4c-edc7-406b-97f0-115a8028e126',
  label: 'Crea trattativa',
  shortLabel: 'Crea trattativa',
  isPinned: true,
  availabilityType: CommandMenuItemAvailabilityType.RECORD_SELECTION,
  availabilityObjectUniversalIdentifier: STANDARD_OBJECT.message.universalIdentifier,
  conditionalAvailabilityExpression: numberOfSelectedRecords === 1,
  frontComponentUniversalIdentifier: CREATE_OPPORTUNITY_FROM_EMAIL_COMPONENT_UNIVERSAL_IDENTIFIER
});
