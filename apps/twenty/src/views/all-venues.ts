import {
  VENUE_CONTACT_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_LOCATION_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_MANAGER_COMPANY_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_MANAGER_PERSON_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_UNIVERSAL_IDENTIFIER,
  VENUE_VERIFIED_AT_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_ZONES_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_EMAILS_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_PHONES_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/venue';
import { defineView } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: '3153df0f-ee1e-43dc-b29a-c2021c72d2cb',
  name: 'Sedi',
  objectUniversalIdentifier: VENUE_UNIVERSAL_IDENTIFIER,
  type: 'TABLE',
  icon: 'IconBuildingCastle',
  position: 0,
  fields: [
    {
      universalIdentifier: 'ad375723-1e5a-43b6-8ac2-e8eb4a4ef397',
      fieldMetadataUniversalIdentifier: VENUE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 240
    },
    {
      universalIdentifier: 'cce54a66-ea24-48fd-94f2-0c7f5c6ee0bb',
      fieldMetadataUniversalIdentifier: VENUE_LOCATION_FIELD_UNIVERSAL_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '9cb5e2d5-ea79-44e3-b80a-c2ec06ee5c21',
      fieldMetadataUniversalIdentifier: VENUE_MANAGER_COMPANY_FIELD_UNIVERSAL_IDENTIFIER,
      position: 2,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'e2c10412-446a-4455-a5c0-7f05e5b4aa89',
      fieldMetadataUniversalIdentifier: VENUE_VERIFIED_AT_FIELD_UNIVERSAL_IDENTIFIER,
      position: 3,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'e8b0f265-02cc-4fde-acba-a6779f9c2dea',
      fieldMetadataUniversalIdentifier: VENUE_CONTACT_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
      position: 4,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'a519efac-b736-41b4-8dbb-59759ee5b1a0',
      fieldMetadataUniversalIdentifier: VENUE_ZONES_FIELD_UNIVERSAL_IDENTIFIER,
      position: 5,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '862ef575-0486-4ca6-9baa-a534caa9440c',
      fieldMetadataUniversalIdentifier: VENUE_MANAGER_PERSON_FIELD_UNIVERSAL_IDENTIFIER,
      position: 6,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '28683696-cc58-4ee8-a4ce-8c37565c08fa',
      fieldMetadataUniversalIdentifier: VENUE_EMAILS_FIELD_UNIVERSAL_IDENTIFIER,
      position: 7,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '6c2a3fcc-c943-4374-af81-140f65509f70',
      fieldMetadataUniversalIdentifier: VENUE_PHONES_FIELD_UNIVERSAL_IDENTIFIER,
      position: 8,
      isVisible: true,
      size: 160
    }
  ]
});
