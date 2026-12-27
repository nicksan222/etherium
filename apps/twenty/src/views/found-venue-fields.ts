import {
  FOUND_VENUE_UNIVERSAL_IDENTIFIER,
  FOUND_VENUE_ADDRESS_FIELD_UNIVERSAL_IDENTIFIER,
  FOUND_VENUE_CAPACITY_FIELD_UNIVERSAL_IDENTIFIER,
  FOUND_VENUE_CAPACITY_SOURCE_URL_FIELD_UNIVERSAL_IDENTIFIER,
  FOUND_VENUE_CONTACT_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
  FOUND_VENUE_DESCRIPTION_FIELD_UNIVERSAL_IDENTIFIER,
  FOUND_VENUE_IS_SOURCE_CHECKED_FIELD_UNIVERSAL_IDENTIFIER,
  FOUND_VENUE_MUNICIPALITY_FIELD_UNIVERSAL_IDENTIFIER,
  FOUND_VENUE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  FOUND_VENUE_RATING_FIELD_UNIVERSAL_IDENTIFIER,
  FOUND_VENUE_SOURCE_URL_FIELD_UNIVERSAL_IDENTIFIER,
  FOUND_VENUE_STATE_FIELD_UNIVERSAL_IDENTIFIER,
  FOUND_VENUE_VENUE_FIELD_UNIVERSAL_IDENTIFIER,
  FOUND_VENUE_VENUE_SEARCH_FIELD_UNIVERSAL_IDENTIFIER,
  FOUND_VENUE_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
  FOUND_VENUE_ZONE_FIELD_UNIVERSAL_IDENTIFIER,
  FOUND_VENUE_EMAIL_FIELD_UNIVERSAL_IDENTIFIER,
  FOUND_VENUE_PHONE_FIELD_UNIVERSAL_IDENTIFIER,
  FOUND_VENUE_CONTACT_SOURCE_URL_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/found-venue';
import { defineView } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: FOUND_VENUE_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
  name: 'Sede trovata: campi',
  objectUniversalIdentifier: FOUND_VENUE_UNIVERSAL_IDENTIFIER,
  type: 'FIELDS_WIDGET',
  icon: 'IconListDetails',
  position: 0,
  fields: [
    {
      universalIdentifier: '098ef99d-fb2f-4927-92e7-8efb64e53dae',
      fieldMetadataUniversalIdentifier: FOUND_VENUE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 240
    },
    {
      universalIdentifier: 'bc609313-a0df-4072-b88a-cf65d4399714',
      fieldMetadataUniversalIdentifier: FOUND_VENUE_RATING_FIELD_UNIVERSAL_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'b4b39cc5-dae1-4df6-9e3e-f1569b5d29de',
      fieldMetadataUniversalIdentifier: FOUND_VENUE_STATE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 2,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '7f424ad0-1979-4559-8cf2-715ae0c60e3e',
      fieldMetadataUniversalIdentifier: FOUND_VENUE_MUNICIPALITY_FIELD_UNIVERSAL_IDENTIFIER,
      position: 3,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '0c8b52e6-5d0c-48a0-9d84-6e06d4565d7a',
      fieldMetadataUniversalIdentifier: FOUND_VENUE_ADDRESS_FIELD_UNIVERSAL_IDENTIFIER,
      position: 4,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '5a510b37-b159-40cf-ab87-3788b7b4e57e',
      fieldMetadataUniversalIdentifier: FOUND_VENUE_DESCRIPTION_FIELD_UNIVERSAL_IDENTIFIER,
      position: 5,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '7973cff9-32f4-4048-bd21-d581b30a2ffb',
      fieldMetadataUniversalIdentifier: FOUND_VENUE_SOURCE_URL_FIELD_UNIVERSAL_IDENTIFIER,
      position: 6,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '81eb589c-5a9e-4b47-80ce-348081c99378',
      fieldMetadataUniversalIdentifier: FOUND_VENUE_IS_SOURCE_CHECKED_FIELD_UNIVERSAL_IDENTIFIER,
      position: 7,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '6b62c826-74fa-4498-b5c6-cb293bf7e616',
      fieldMetadataUniversalIdentifier: FOUND_VENUE_CAPACITY_FIELD_UNIVERSAL_IDENTIFIER,
      position: 8,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'eba70759-9a09-4352-94a5-1f53cd36ac75',
      fieldMetadataUniversalIdentifier: FOUND_VENUE_CAPACITY_SOURCE_URL_FIELD_UNIVERSAL_IDENTIFIER,
      position: 9,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'cd747d96-7e2f-4c33-aec8-e6aa18f13a3d',
      fieldMetadataUniversalIdentifier: FOUND_VENUE_VENUE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 10,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'b20da273-7d69-4866-b7cc-76db00bf46b0',
      fieldMetadataUniversalIdentifier: FOUND_VENUE_CONTACT_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
      position: 11,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'eeab742b-cd47-470e-82c3-098577c4df7c',
      fieldMetadataUniversalIdentifier: FOUND_VENUE_VENUE_SEARCH_FIELD_UNIVERSAL_IDENTIFIER,
      position: 12,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '8bb377bc-09c9-4751-accb-c42edf51aeb0',
      fieldMetadataUniversalIdentifier: FOUND_VENUE_ZONE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 13,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '807c02c1-c4b8-4627-8001-1aa67210133c',
      fieldMetadataUniversalIdentifier: FOUND_VENUE_EMAIL_FIELD_UNIVERSAL_IDENTIFIER,
      position: 14,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'aa825a8b-b0df-4df4-907c-03d013ea9b28',
      fieldMetadataUniversalIdentifier: FOUND_VENUE_PHONE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 15,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'b0995fda-eac6-48ef-a185-a0c6b87e14a4',
      fieldMetadataUniversalIdentifier: FOUND_VENUE_CONTACT_SOURCE_URL_FIELD_UNIVERSAL_IDENTIFIER,
      position: 16,
      isVisible: true,
      size: 160
    }
  ]
});
