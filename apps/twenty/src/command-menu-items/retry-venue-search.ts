import {
  RETRY_VENUE_SEARCH_COMPONENT_UNIVERSAL_IDENTIFIER,
  VENUE_SEARCH_UNIVERSAL_IDENTIFIER
} from 'src/constants/venue-search';
import {
  CommandMenuItemAvailabilityType,
  defineCommandMenuItem,
  numberOfSelectedRecords,
  noneEquals,
  selectedRecords
} from 'twenty-sdk/define';

export default defineCommandMenuItem({
  universalIdentifier: 'd116aeb2-b1b5-45b2-8a80-a728451cb8ee',
  label: 'Ripeti ricerca',
  shortLabel: 'Ripeti',
  isPinned: true,
  availabilityType: CommandMenuItemAvailabilityType.RECORD_SELECTION,
  availabilityObjectUniversalIdentifier: VENUE_SEARCH_UNIVERSAL_IDENTIFIER,
  conditionalAvailabilityExpression:
    numberOfSelectedRecords === 1 && noneEquals(selectedRecords, 'status', 'DONE'),
  frontComponentUniversalIdentifier: RETRY_VENUE_SEARCH_COMPONENT_UNIVERSAL_IDENTIFIER
});
