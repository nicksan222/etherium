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
  universalIdentifier: '7cb39df4-332d-4dbd-9698-1ed918f6d862',
  name: 'Ruoli negli eventi',
  objectUniversalIdentifier: EVENT_ROLE_UNIVERSAL_IDENTIFIER,
  type: 'TABLE',
  icon: 'IconListDetails',
  position: 0,
  fields: [
    {
      universalIdentifier: 'ce353a4e-3fb3-41cc-9433-80d2ad553bf1',
      fieldMetadataUniversalIdentifier: EVENT_ROLE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 240
    },
    {
      universalIdentifier: '0f61f642-0469-4fc6-b37e-8a2152e04112',
      fieldMetadataUniversalIdentifier: EVENT_ROLE_EVENT_PROJECT_FIELD_UNIVERSAL_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '49b7042c-9488-4a91-8ece-7416bb56d442',
      fieldMetadataUniversalIdentifier: EVENT_ROLE_PART_FIELD_UNIVERSAL_IDENTIFIER,
      position: 2,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'a88a144f-4e09-49b0-acdf-234d3be479ef',
      fieldMetadataUniversalIdentifier: EVENT_ROLE_PERSON_FIELD_UNIVERSAL_IDENTIFIER,
      position: 3,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '57377234-ba15-43bb-9d3a-95d4695cca35',
      fieldMetadataUniversalIdentifier: EVENT_ROLE_COMPANY_FIELD_UNIVERSAL_IDENTIFIER,
      position: 4,
      isVisible: true,
      size: 160
    }
  ]
});
