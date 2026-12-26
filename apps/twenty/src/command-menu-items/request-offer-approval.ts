import { OFFER_UNIVERSAL_IDENTIFIER } from 'src/constants/offer';
import { REQUEST_OFFER_APPROVAL_COMPONENT_UNIVERSAL_IDENTIFIER } from 'src/constants/request-offer-approval';
import {
  CommandMenuItemAvailabilityType,
  defineCommandMenuItem,
  numberOfSelectedRecords,
  everyEquals,
  selectedRecords
} from 'twenty-sdk/define';

export default defineCommandMenuItem({
  universalIdentifier: '44306e70-2686-4177-a431-bb4a795183e8',
  label: 'Chiedi approvazione',
  shortLabel: 'Chiedi approvazione',
  isPinned: true,
  availabilityType: CommandMenuItemAvailabilityType.RECORD_SELECTION,
  availabilityObjectUniversalIdentifier: OFFER_UNIVERSAL_IDENTIFIER,
  conditionalAvailabilityExpression:
    numberOfSelectedRecords === 1 && everyEquals(selectedRecords, 'status', 'DRAFT'),
  frontComponentUniversalIdentifier: REQUEST_OFFER_APPROVAL_COMPONENT_UNIVERSAL_IDENTIFIER
});
