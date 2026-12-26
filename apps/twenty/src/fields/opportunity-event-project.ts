import {
  EVENT_PROJECT_OPPORTUNITIES_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_PROJECT_UNIVERSAL_IDENTIFIER
} from 'src/constants/event-project';
import { OPPORTUNITY_EVENT_PROJECT_FIELD_UNIVERSAL_IDENTIFIER } from 'src/constants/opportunity';
import {
  defineField,
  FieldType,
  OnDeleteAction,
  RelationType,
  STANDARD_OBJECT
} from 'twenty-sdk/define';

export default defineField({
  objectUniversalIdentifier: STANDARD_OBJECT.opportunity.universalIdentifier,
  universalIdentifier: OPPORTUNITY_EVENT_PROJECT_FIELD_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'eventProject',
  label: 'Evento',
  icon: 'IconCalendarEvent',
  relationTargetObjectMetadataUniversalIdentifier: EVENT_PROJECT_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier:
    EVENT_PROJECT_OPPORTUNITIES_FIELD_UNIVERSAL_IDENTIFIER,
  universalSettings: {
    relationType: RelationType.MANY_TO_ONE,
    onDelete: OnDeleteAction.SET_NULL,
    joinColumnName: 'eventProjectId'
  }
});
