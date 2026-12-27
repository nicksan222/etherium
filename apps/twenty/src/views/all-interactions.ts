import {
  INTERACTION_CHANNEL_FIELD_UNIVERSAL_IDENTIFIER,
  INTERACTION_DIRECTION_FIELD_UNIVERSAL_IDENTIFIER,
  INTERACTION_EVENT_REQUEST_FIELD_UNIVERSAL_IDENTIFIER,
  INTERACTION_FOLLOW_UP_ON_FIELD_UNIVERSAL_IDENTIFIER,
  INTERACTION_HAPPENED_AT_FIELD_UNIVERSAL_IDENTIFIER,
  INTERACTION_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  INTERACTION_OUTCOME_FIELD_UNIVERSAL_IDENTIFIER,
  INTERACTION_PERSON_FIELD_UNIVERSAL_IDENTIFIER,
  INTERACTION_SUPPLIER_FIELD_UNIVERSAL_IDENTIFIER,
  INTERACTION_UNIVERSAL_IDENTIFIER,
  INTERACTION_VENUE_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/interaction';
import { APPLICATION_UNIVERSAL_IDENTIFIER } from 'src/constants/universal-identifiers';
import { defineView, getFieldUniversalIdentifier } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: '00675c12-0564-4746-884f-711d3abc08b5',
  name: 'Interazioni',
  objectUniversalIdentifier: INTERACTION_UNIVERSAL_IDENTIFIER,
  type: 'TABLE',
  icon: 'IconMessages',
  position: 0,
  fields: [
    {
      universalIdentifier: '5d630ce0-ecee-4be2-8173-1ffa02fe0c90',
      fieldMetadataUniversalIdentifier: INTERACTION_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 240
    },
    {
      universalIdentifier: 'a44307de-43ba-49df-bb61-73dcaea43b46',
      fieldMetadataUniversalIdentifier: INTERACTION_HAPPENED_AT_FIELD_UNIVERSAL_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'e9d10cfa-1a73-451c-88f7-c0df71027fc4',
      fieldMetadataUniversalIdentifier: INTERACTION_CHANNEL_FIELD_UNIVERSAL_IDENTIFIER,
      position: 2,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '49afd8a0-d3b7-48e6-a9d9-7bb5b1a479d4',
      fieldMetadataUniversalIdentifier: INTERACTION_DIRECTION_FIELD_UNIVERSAL_IDENTIFIER,
      position: 3,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'f4c167e2-4b10-4893-8a8f-6abee20ef9ca',
      fieldMetadataUniversalIdentifier: INTERACTION_OUTCOME_FIELD_UNIVERSAL_IDENTIFIER,
      position: 4,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '57896b7f-1cbc-4599-9de8-b54b403b481f',
      fieldMetadataUniversalIdentifier: INTERACTION_VENUE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 5,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '6468837d-1aa0-4045-812c-94f6db9e5821',
      fieldMetadataUniversalIdentifier: INTERACTION_SUPPLIER_FIELD_UNIVERSAL_IDENTIFIER,
      position: 6,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'b2189750-0276-4e10-851b-e5f16bc2fbb2',
      fieldMetadataUniversalIdentifier: INTERACTION_EVENT_REQUEST_FIELD_UNIVERSAL_IDENTIFIER,
      position: 7,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '36931dd5-1cfe-45c2-9399-5910dea7fc40',
      fieldMetadataUniversalIdentifier: INTERACTION_PERSON_FIELD_UNIVERSAL_IDENTIFIER,
      position: 8,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '85941ddb-bdf9-4c7a-92db-6650fb96e6f1',
      fieldMetadataUniversalIdentifier: INTERACTION_FOLLOW_UP_ON_FIELD_UNIVERSAL_IDENTIFIER,
      position: 9,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '0f7ebc11-3c30-4741-bfbb-fe55a7f4e5cd',
      fieldMetadataUniversalIdentifier: getFieldUniversalIdentifier({
        applicationUniversalIdentifier: APPLICATION_UNIVERSAL_IDENTIFIER,
        objectUniversalIdentifier: INTERACTION_UNIVERSAL_IDENTIFIER,
        name: 'createdBy'
      }),
      position: 10,
      isVisible: true,
      size: 160
    }
  ],
  sorts: [
    {
      universalIdentifier: '5c424d06-1b02-4eb0-9324-0ea2ad2cc50e',
      fieldMetadataUniversalIdentifier: INTERACTION_HAPPENED_AT_FIELD_UNIVERSAL_IDENTIFIER,
      direction: 'DESC'
    }
  ]
});
