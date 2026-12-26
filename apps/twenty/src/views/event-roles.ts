import { EVENT_ROLES_VIEW_UNIVERSAL_IDENTIFIER } from 'src/constants/event-project';
import {
  EVENT_ROLE_COMPANY_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_ROLE_EVENT_PROJECT_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_ROLE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_ROLE_PART_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_ROLE_PERSON_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_ROLE_UNIVERSAL_IDENTIFIER
} from 'src/constants/event-role';
import { defineView } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: EVENT_ROLES_VIEW_UNIVERSAL_IDENTIFIER,
  name: 'Persone',
  objectUniversalIdentifier: EVENT_ROLE_UNIVERSAL_IDENTIFIER,
  type: 'TABLE_WIDGET',
  icon: 'IconUsers',
  position: 0,
  fields: [
    {
      universalIdentifier: 'fa6ef7dd-1333-42e9-829f-512c1bf79807',
      fieldMetadataUniversalIdentifier: EVENT_ROLE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 220
    },
    {
      universalIdentifier: 'c07cae83-b03d-48ee-bd4a-e13a594006ef',
      fieldMetadataUniversalIdentifier: EVENT_ROLE_PART_FIELD_UNIVERSAL_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: 'c5e73c1d-6915-46f5-935d-34271a9740af',
      fieldMetadataUniversalIdentifier: EVENT_ROLE_PERSON_FIELD_UNIVERSAL_IDENTIFIER,
      position: 2,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: '3d7dfdfb-61b3-4be7-a2fd-4d2e20e69a6f',
      fieldMetadataUniversalIdentifier: EVENT_ROLE_COMPANY_FIELD_UNIVERSAL_IDENTIFIER,
      position: 3,
      isVisible: true,
      size: 150
    }
  ],
  filters: [
    {
      universalIdentifier: '9196424d-56de-42ca-808c-1fff7abed9c0',
      fieldMetadataUniversalIdentifier: EVENT_ROLE_EVENT_PROJECT_FIELD_UNIVERSAL_IDENTIFIER,
      operand: 'IS',
      value: { selectedRecordIds: [], isCurrentRecordSelected: true }
    }
  ]
});
