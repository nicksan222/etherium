import { CREATE_OFFER_VERSION_COMPONENT_UNIVERSAL_IDENTIFIER } from 'src/constants/create-offer-version';
import { OFFER_UNIVERSAL_IDENTIFIER } from 'src/constants/offer';
import {
  CommandMenuItemAvailabilityType,
  defineCommandMenuItem,
  numberOfSelectedRecords,
  everyEquals,
  selectedRecords
} from 'twenty-sdk/define';

export default defineCommandMenuItem({
  universalIdentifier: 'a1fa2007-0082-480c-adc6-c88c9e4b1ce0',
  label: 'Nuova versione',
  shortLabel: 'Nuova versione',
  isPinned: true,
  availabilityType: CommandMenuItemAvailabilityType.RECORD_SELECTION,
  availabilityObjectUniversalIdentifier: OFFER_UNIVERSAL_IDENTIFIER,
  conditionalAvailabilityExpression:
    numberOfSelectedRecords === 1 && everyEquals(selectedRecords, 'status', 'SENT'),
  frontComponentUniversalIdentifier: CREATE_OFFER_VERSION_COMPONENT_UNIVERSAL_IDENTIFIER
});
