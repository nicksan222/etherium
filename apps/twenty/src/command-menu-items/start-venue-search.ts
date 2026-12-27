import { START_VENUE_SEARCH_COMPONENT_UNIVERSAL_IDENTIFIER } from 'src/constants/venue-search';
import { ZONE_UNIVERSAL_IDENTIFIER } from 'src/constants/zone';
import {
  CommandMenuItemAvailabilityType,
  defineCommandMenuItem,
  numberOfSelectedRecords
} from 'twenty-sdk/define';

export default defineCommandMenuItem({
  universalIdentifier: '79d42240-a4a4-4c34-a8a9-d4520d20a1d6',
  label: 'Cerca sedi',
  shortLabel: 'Cerca sedi',
  isPinned: true,
  availabilityType: CommandMenuItemAvailabilityType.RECORD_SELECTION,
  availabilityObjectUniversalIdentifier: ZONE_UNIVERSAL_IDENTIFIER,
  conditionalAvailabilityExpression: numberOfSelectedRecords === 1,
  frontComponentUniversalIdentifier: START_VENUE_SEARCH_COMPONENT_UNIVERSAL_IDENTIFIER
});
