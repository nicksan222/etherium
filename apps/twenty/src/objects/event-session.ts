import {
  EVENT_PROJECT_SESSIONS_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_PROJECT_UNIVERSAL_IDENTIFIER
} from 'src/constants/event-project';
import {
  EVENT_SESSION_ENDS_AT_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_SESSION_EVENT_PROJECT_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_SESSION_EXPECTED_PEOPLE_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_SESSION_LAYOUT_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_SESSION_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_SESSION_SPACE_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_SESSION_STARTS_AT_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_SESSION_UNIVERSAL_IDENTIFIER,
  EVENT_SESSION_VENUE_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/event-session';
import { SPACE_LAYOUT_OPTIONS } from 'src/constants/space-layout';
import {
  VENUE_SESSIONS_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_UNIVERSAL_IDENTIFIER
} from 'src/constants/venue';
import {
  VENUE_SPACE_SESSIONS_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_SPACE_UNIVERSAL_IDENTIFIER
} from 'src/constants/venue-space';
import { defineObject, FieldType, OnDeleteAction, RelationType } from 'twenty-sdk/define';

export default defineObject({
  universalIdentifier: EVENT_SESSION_UNIVERSAL_IDENTIFIER,
  nameSingular: 'eventSession',
  namePlural: 'eventSessions',
  labelSingular: 'Sessione',
  labelPlural: 'Sessioni',
  description: 'Una parte dell’evento, in un luogo e a un orario.',
  icon: 'IconClock',
  labelIdentifierFieldMetadataUniversalIdentifier: EVENT_SESSION_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  fields: [
    {
      universalIdentifier: EVENT_SESSION_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'name',
      label: 'Nome',
      icon: 'IconAbc'
    },
    {
      universalIdentifier: EVENT_SESSION_EVENT_PROJECT_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.RELATION,
      name: 'eventProject',
      label: 'Evento',
      icon: 'IconCalendarEvent',
      relationTargetObjectMetadataUniversalIdentifier: EVENT_PROJECT_UNIVERSAL_IDENTIFIER,
      relationTargetFieldMetadataUniversalIdentifier:
        EVENT_PROJECT_SESSIONS_FIELD_UNIVERSAL_IDENTIFIER,
      universalSettings: {
        relationType: RelationType.MANY_TO_ONE,
        onDelete: OnDeleteAction.CASCADE,
        joinColumnName: 'eventProjectId'
      }
    },
    {
      universalIdentifier: EVENT_SESSION_STARTS_AT_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.DATE_TIME,
      name: 'startsAt',
      label: 'Inizio',
      icon: 'IconClockPlay'
    },
    {
      universalIdentifier: EVENT_SESSION_ENDS_AT_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.DATE_TIME,
      name: 'endsAt',
      label: 'Fine',
      icon: 'IconClockStop'
    },
    {
      universalIdentifier: EVENT_SESSION_VENUE_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.RELATION,
      name: 'venue',
      label: 'Sede',
      icon: 'IconBuildingCastle',
      relationTargetObjectMetadataUniversalIdentifier: VENUE_UNIVERSAL_IDENTIFIER,
      relationTargetFieldMetadataUniversalIdentifier: VENUE_SESSIONS_FIELD_UNIVERSAL_IDENTIFIER,
      universalSettings: {
        relationType: RelationType.MANY_TO_ONE,
        onDelete: OnDeleteAction.SET_NULL,
        joinColumnName: 'venueId'
      }
    },
    {
      universalIdentifier: EVENT_SESSION_SPACE_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.RELATION,
      name: 'space',
      label: 'Spazio',
      icon: 'IconDoor',
      relationTargetObjectMetadataUniversalIdentifier: VENUE_SPACE_UNIVERSAL_IDENTIFIER,
      relationTargetFieldMetadataUniversalIdentifier:
        VENUE_SPACE_SESSIONS_FIELD_UNIVERSAL_IDENTIFIER,
      universalSettings: {
        relationType: RelationType.MANY_TO_ONE,
        onDelete: OnDeleteAction.SET_NULL,
        joinColumnName: 'spaceId'
      }
    },
    {
      universalIdentifier: EVENT_SESSION_LAYOUT_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.SELECT,
      name: 'layout',
      label: 'Allestimento',
      icon: 'IconArmchair',
      options: SPACE_LAYOUT_OPTIONS
    },
    {
      universalIdentifier: EVENT_SESSION_EXPECTED_PEOPLE_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.NUMBER,
      name: 'expectedPeople',
      label: 'Persone previste',
      icon: 'IconUsers'
    }
  ]
});
