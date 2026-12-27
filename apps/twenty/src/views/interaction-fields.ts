import {
  INTERACTION_CHANNEL_FIELD_UNIVERSAL_IDENTIFIER,
  INTERACTION_DIRECTION_FIELD_UNIVERSAL_IDENTIFIER,
  INTERACTION_EVENT_REQUEST_FIELD_UNIVERSAL_IDENTIFIER,
  INTERACTION_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
  INTERACTION_FOLLOW_UP_ON_FIELD_UNIVERSAL_IDENTIFIER,
  INTERACTION_HAPPENED_AT_FIELD_UNIVERSAL_IDENTIFIER,
  INTERACTION_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  INTERACTION_OUTCOME_FIELD_UNIVERSAL_IDENTIFIER,
  INTERACTION_PERSON_FIELD_UNIVERSAL_IDENTIFIER,
  INTERACTION_SUMMARY_FIELD_UNIVERSAL_IDENTIFIER,
  INTERACTION_SUPPLIER_FIELD_UNIVERSAL_IDENTIFIER,
  INTERACTION_UNIVERSAL_IDENTIFIER,
  INTERACTION_VENUE_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/interaction';
import { APPLICATION_UNIVERSAL_IDENTIFIER } from 'src/constants/universal-identifiers';
import { defineView, getFieldUniversalIdentifier } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: INTERACTION_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
  name: 'Interazione: campi',
  objectUniversalIdentifier: INTERACTION_UNIVERSAL_IDENTIFIER,
  type: 'FIELDS_WIDGET',
  icon: 'IconListDetails',
  position: 0,
  fields: [
    {
      universalIdentifier: 'ec881e44-805d-4c65-8d7f-bb2357a8981e',
      fieldMetadataUniversalIdentifier: INTERACTION_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 240
    },
    {
      universalIdentifier: 'f0716e27-c965-4bea-8114-0a49640d2170',
      fieldMetadataUniversalIdentifier: INTERACTION_HAPPENED_AT_FIELD_UNIVERSAL_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'e55ab416-053e-44ba-b4b4-c3477c9eeeff',
      fieldMetadataUniversalIdentifier: INTERACTION_CHANNEL_FIELD_UNIVERSAL_IDENTIFIER,
      position: 2,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'a2943cd1-5982-49b3-82b2-3bca9fecc42c',
      fieldMetadataUniversalIdentifier: INTERACTION_DIRECTION_FIELD_UNIVERSAL_IDENTIFIER,
      position: 3,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '13f6d5ca-401b-4b67-9a65-26a1421cfa90',
      fieldMetadataUniversalIdentifier: INTERACTION_OUTCOME_FIELD_UNIVERSAL_IDENTIFIER,
      position: 4,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'eeb33931-57dc-4808-b805-7686789c02c5',
      fieldMetadataUniversalIdentifier: INTERACTION_SUMMARY_FIELD_UNIVERSAL_IDENTIFIER,
      position: 5,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '0e7de567-cf60-4d1f-af95-3cafecc73541',
      fieldMetadataUniversalIdentifier: INTERACTION_FOLLOW_UP_ON_FIELD_UNIVERSAL_IDENTIFIER,
      position: 6,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '021934d2-aa1b-47ea-a756-a7e211d15c9d',
      fieldMetadataUniversalIdentifier: INTERACTION_EVENT_REQUEST_FIELD_UNIVERSAL_IDENTIFIER,
      position: 7,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '7b63f3f1-4a7d-4b96-a2dd-4378594c87e7',
      fieldMetadataUniversalIdentifier: INTERACTION_VENUE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 8,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '3cea71ec-e337-43bb-9926-830a49650020',
      fieldMetadataUniversalIdentifier: INTERACTION_SUPPLIER_FIELD_UNIVERSAL_IDENTIFIER,
      position: 9,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'a7fbb292-a5d3-4c45-8abc-26b7edb8dc62',
      fieldMetadataUniversalIdentifier: INTERACTION_PERSON_FIELD_UNIVERSAL_IDENTIFIER,
      position: 10,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'f5e77937-19be-44f7-84f9-d01abb1d41c5',
      fieldMetadataUniversalIdentifier: getFieldUniversalIdentifier({
        applicationUniversalIdentifier: APPLICATION_UNIVERSAL_IDENTIFIER,
        objectUniversalIdentifier: INTERACTION_UNIVERSAL_IDENTIFIER,
        name: 'createdBy'
      }),
      position: 11,
      isVisible: true,
      size: 160
    }
  ]
});
