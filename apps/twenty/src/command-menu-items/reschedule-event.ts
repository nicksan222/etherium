import { EVENT_PROJECT_UNIVERSAL_IDENTIFIER } from 'src/constants/event-project';
import { RESCHEDULE_EVENT_COMPONENT_UNIVERSAL_IDENTIFIER } from 'src/constants/reschedule-event';
import {
  CommandMenuItemAvailabilityType,
  defineCommandMenuItem,
  numberOfSelectedRecords
} from 'twenty-sdk/define';

export default defineCommandMenuItem({
  universalIdentifier: 'fa6f7876-8456-494e-9104-0b1860279ac4',
  label: 'Sposta evento',
  shortLabel: 'Sposta',
  isPinned: true,
  availabilityType: CommandMenuItemAvailabilityType.RECORD_SELECTION,
  availabilityObjectUniversalIdentifier: EVENT_PROJECT_UNIVERSAL_IDENTIFIER,
  conditionalAvailabilityExpression: numberOfSelectedRecords === 1,
  frontComponentUniversalIdentifier: RESCHEDULE_EVENT_COMPONENT_UNIVERSAL_IDENTIFIER
});
