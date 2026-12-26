import { CREATE_EVENT_FROM_OFFER_COMPONENT_UNIVERSAL_IDENTIFIER } from 'src/constants/create-event-from-offer';
import { SENT_OFFER_UNIVERSAL_IDENTIFIER } from 'src/constants/sent-offer';
import {
  CommandMenuItemAvailabilityType,
  defineCommandMenuItem,
  numberOfSelectedRecords,
  selectedRecords,
  everyDefined
} from 'twenty-sdk/define';

export default defineCommandMenuItem({
  universalIdentifier: 'a3bf5328-fa97-46cd-a5a0-383efcc72aba',
  label: 'Crea evento',
  shortLabel: 'Crea evento',
  isPinned: true,
  availabilityType: CommandMenuItemAvailabilityType.RECORD_SELECTION,
  availabilityObjectUniversalIdentifier: SENT_OFFER_UNIVERSAL_IDENTIFIER,
  conditionalAvailabilityExpression:
    numberOfSelectedRecords === 1 && everyDefined(selectedRecords, 'acceptedAt'),
  frontComponentUniversalIdentifier: CREATE_EVENT_FROM_OFFER_COMPONENT_UNIVERSAL_IDENTIFIER
});
