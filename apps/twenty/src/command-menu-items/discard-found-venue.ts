import {
  DISCARD_FOUND_VENUE_COMPONENT_UNIVERSAL_IDENTIFIER,
  FOUND_VENUE_UNIVERSAL_IDENTIFIER
} from 'src/constants/found-venue';
import {
  CommandMenuItemAvailabilityType,
  defineCommandMenuItem,
  numberOfSelectedRecords,
  noneEquals,
  selectedRecords
} from 'twenty-sdk/define';

export default defineCommandMenuItem({
  universalIdentifier: '380e5416-162b-4eef-a646-e25e95a4b38f',
  label: 'Scarta',
  shortLabel: 'Scarta',
  isPinned: true,
  availabilityType: CommandMenuItemAvailabilityType.RECORD_SELECTION,
  availabilityObjectUniversalIdentifier: FOUND_VENUE_UNIVERSAL_IDENTIFIER,
  conditionalAvailabilityExpression:
    numberOfSelectedRecords === 1 &&
    noneEquals(selectedRecords, 'state', 'KNOWN') &&
    noneEquals(selectedRecords, 'state', 'ADDED') &&
    noneEquals(selectedRecords, 'state', 'DISCARDED'),
  frontComponentUniversalIdentifier: DISCARD_FOUND_VENUE_COMPONENT_UNIVERSAL_IDENTIFIER
});
