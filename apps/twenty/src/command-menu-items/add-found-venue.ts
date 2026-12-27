import {
  ADD_FOUND_VENUE_COMPONENT_UNIVERSAL_IDENTIFIER,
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
  universalIdentifier: 'b68870c8-862f-4f9f-80bd-d0f5b9af0533',
  label: 'Aggiungi sede',
  shortLabel: 'Aggiungi',
  isPinned: true,
  availabilityType: CommandMenuItemAvailabilityType.RECORD_SELECTION,
  availabilityObjectUniversalIdentifier: FOUND_VENUE_UNIVERSAL_IDENTIFIER,
  conditionalAvailabilityExpression:
    numberOfSelectedRecords === 1 &&
    noneEquals(selectedRecords, 'state', 'KNOWN') &&
    noneEquals(selectedRecords, 'state', 'ADDED') &&
    noneEquals(selectedRecords, 'state', 'DISCARDED'),
  frontComponentUniversalIdentifier: ADD_FOUND_VENUE_COMPONENT_UNIVERSAL_IDENTIFIER
});
