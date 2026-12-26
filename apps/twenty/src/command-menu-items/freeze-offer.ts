import { FREEZE_OFFER_COMPONENT_UNIVERSAL_IDENTIFIER } from 'src/constants/freeze-offer';
import { OFFER_UNIVERSAL_IDENTIFIER } from 'src/constants/offer';
import {
  CommandMenuItemAvailabilityType,
  defineCommandMenuItem,
  numberOfSelectedRecords,
  everyEquals,
  selectedRecords
} from 'twenty-sdk/define';

export default defineCommandMenuItem({
  universalIdentifier: 'ab4b2f72-12fe-42f3-9871-a2bca87cd960',
  label: 'Prepara per l’invio',
  shortLabel: 'Prepara',
  isPinned: true,
  availabilityType: CommandMenuItemAvailabilityType.RECORD_SELECTION,
  availabilityObjectUniversalIdentifier: OFFER_UNIVERSAL_IDENTIFIER,
  conditionalAvailabilityExpression:
    numberOfSelectedRecords === 1 && everyEquals(selectedRecords, 'status', 'DRAFT'),
  frontComponentUniversalIdentifier: FREEZE_OFFER_COMPONENT_UNIVERSAL_IDENTIFIER
});
