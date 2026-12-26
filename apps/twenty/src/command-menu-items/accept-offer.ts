import { ACCEPT_OFFER_COMPONENT_UNIVERSAL_IDENTIFIER } from 'src/constants/accept-offer';
import { SENT_OFFER_UNIVERSAL_IDENTIFIER } from 'src/constants/sent-offer';
import {
  CommandMenuItemAvailabilityType,
  defineCommandMenuItem,
  numberOfSelectedRecords,
  selectedRecords,
  noneDefined
} from 'twenty-sdk/define';

export default defineCommandMenuItem({
  universalIdentifier: 'a4858f44-e1ff-44fa-8fc1-971be759736e',
  label: 'Registra accettazione',
  shortLabel: 'Accettata',
  isPinned: true,
  availabilityType: CommandMenuItemAvailabilityType.RECORD_SELECTION,
  availabilityObjectUniversalIdentifier: SENT_OFFER_UNIVERSAL_IDENTIFIER,
  conditionalAvailabilityExpression:
    numberOfSelectedRecords === 1 && noneDefined(selectedRecords, 'acceptedAt'),
  frontComponentUniversalIdentifier: ACCEPT_OFFER_COMPONENT_UNIVERSAL_IDENTIFIER
});
