import {
  VENUE_CONSTRAINTS_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_CONTACT_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
  VENUE_LOCATION_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_MANAGER_COMPANY_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_MANAGER_PERSON_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_SOURCE_URL_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_UNIVERSAL_IDENTIFIER,
  VENUE_VERIFIED_AT_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_ZONES_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_DESCRIPTION_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_EMAILS_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_PHONES_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/venue';
import { defineView } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: VENUE_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
  name: 'Sede: campi',
  objectUniversalIdentifier: VENUE_UNIVERSAL_IDENTIFIER,
  type: 'FIELDS_WIDGET',
  icon: 'IconListDetails',
  position: 0,
  fields: [
    {
      universalIdentifier: '539f4a1f-4318-4e45-9f64-1a8615083005',
      fieldMetadataUniversalIdentifier: VENUE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 240
    },
    {
      universalIdentifier: '7afa4cc2-963c-4d35-a4ad-d4bd916807ac',
      fieldMetadataUniversalIdentifier: VENUE_LOCATION_FIELD_UNIVERSAL_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '04f3551b-2e6e-4c5c-b6fd-a60cdf27d495',
      fieldMetadataUniversalIdentifier: VENUE_CONSTRAINTS_FIELD_UNIVERSAL_IDENTIFIER,
      position: 2,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '19b22f2f-2cd5-4f19-bd6e-3bdf3cb91335',
      fieldMetadataUniversalIdentifier: VENUE_SOURCE_URL_FIELD_UNIVERSAL_IDENTIFIER,
      position: 3,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '31f4971d-50e4-40d6-9369-98f820ac8931',
      fieldMetadataUniversalIdentifier: VENUE_VERIFIED_AT_FIELD_UNIVERSAL_IDENTIFIER,
      position: 4,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '62145108-cde4-43c4-af9c-fbccdf646854',
      fieldMetadataUniversalIdentifier: VENUE_MANAGER_COMPANY_FIELD_UNIVERSAL_IDENTIFIER,
      position: 5,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '54d4a7b3-023c-4dd0-aff0-cb13582e17bf',
      fieldMetadataUniversalIdentifier: VENUE_CONTACT_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
      position: 6,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'a7e406e6-de3f-466b-bc7b-763a83c25b3a',
      fieldMetadataUniversalIdentifier: VENUE_ZONES_FIELD_UNIVERSAL_IDENTIFIER,
      position: 7,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '7ec9ac7f-3f4b-4c46-b853-ac945d8a4252',
      fieldMetadataUniversalIdentifier: VENUE_MANAGER_PERSON_FIELD_UNIVERSAL_IDENTIFIER,
      position: 8,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '406cc92b-e4fc-4913-bc94-1bcb24300233',
      fieldMetadataUniversalIdentifier: VENUE_DESCRIPTION_FIELD_UNIVERSAL_IDENTIFIER,
      position: 9,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '19e6c3c9-42c1-4662-9080-f0145d55a550',
      fieldMetadataUniversalIdentifier: VENUE_EMAILS_FIELD_UNIVERSAL_IDENTIFIER,
      position: 10,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '32776ad6-af23-428e-a14b-2c8b77ad9654',
      fieldMetadataUniversalIdentifier: VENUE_PHONES_FIELD_UNIVERSAL_IDENTIFIER,
      position: 11,
      isVisible: true,
      size: 160
    }
  ]
});
