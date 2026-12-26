import { APPLY_TEMPLATE_COMPONENT_UNIVERSAL_IDENTIFIER } from 'src/constants/apply-template';
import { EVENT_PROJECT_UNIVERSAL_IDENTIFIER } from 'src/constants/event-project';
import {
  CommandMenuItemAvailabilityType,
  defineCommandMenuItem,
  numberOfSelectedRecords
} from 'twenty-sdk/define';

export default defineCommandMenuItem({
  universalIdentifier: '996f79bb-4dfc-4777-b975-1017ae9b6759',
  label: 'Applica modello',
  shortLabel: 'Modello',
  isPinned: true,
  availabilityType: CommandMenuItemAvailabilityType.RECORD_SELECTION,
  availabilityObjectUniversalIdentifier: EVENT_PROJECT_UNIVERSAL_IDENTIFIER,
  conditionalAvailabilityExpression: numberOfSelectedRecords === 1,
  frontComponentUniversalIdentifier: APPLY_TEMPLATE_COMPONENT_UNIVERSAL_IDENTIFIER
});
