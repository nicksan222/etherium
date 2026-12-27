import {
  FOUND_VENUE_UNIVERSAL_IDENTIFIER,
  FOUND_VENUE_CAPACITY_FIELD_UNIVERSAL_IDENTIFIER,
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
  FOUND_VENUE_ZONE_FIELD_UNIVERSAL_IDENTIFIER,
  FOUND_VENUE_EMAIL_FIELD_UNIVERSAL_IDENTIFIER,
  FOUND_VENUE_PHONE_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/found-venue';
import { defineView } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: 'a2aca717-5b1c-4d15-9012-eccea95d8ced',
  name: 'Sedi trovate',
  objectUniversalIdentifier: FOUND_VENUE_UNIVERSAL_IDENTIFIER,
  type: 'TABLE',
  icon: 'IconMapSearch',
  position: 0,
  fields: [
    {
      universalIdentifier: 'ce11fef3-17d6-4b66-a567-565ac45ae650',
      fieldMetadataUniversalIdentifier: FOUND_VENUE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 240
    },
    {
      universalIdentifier: '609d25db-5511-4409-8821-93ac634ab233',
      fieldMetadataUniversalIdentifier: FOUND_VENUE_RATING_FIELD_UNIVERSAL_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '46f881b0-401b-4834-b5ea-887adbfc7dd1',
      fieldMetadataUniversalIdentifier: FOUND_VENUE_STATE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 2,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'dccd4c15-555d-484e-a1b9-d695957f0d26',
      fieldMetadataUniversalIdentifier: FOUND_VENUE_MUNICIPALITY_FIELD_UNIVERSAL_IDENTIFIER,
      position: 3,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '7d5eb32a-44fd-42c3-b66f-69f59da1748f',
      fieldMetadataUniversalIdentifier: FOUND_VENUE_VENUE_SEARCH_FIELD_UNIVERSAL_IDENTIFIER,
      position: 4,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'd1e51009-c378-4bcf-a167-377c8cbb5e70',
      fieldMetadataUniversalIdentifier: FOUND_VENUE_CAPACITY_FIELD_UNIVERSAL_IDENTIFIER,
      position: 5,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '3c13a7b7-f965-4ab0-99d5-abce18ba1240',
      fieldMetadataUniversalIdentifier: FOUND_VENUE_SOURCE_URL_FIELD_UNIVERSAL_IDENTIFIER,
      position: 6,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '6456c61f-b9e4-4e7d-9369-72babc74c8b7',
      fieldMetadataUniversalIdentifier: FOUND_VENUE_IS_SOURCE_CHECKED_FIELD_UNIVERSAL_IDENTIFIER,
      position: 7,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '1447b2ad-c48a-4029-bc5e-98be4da08927',
      fieldMetadataUniversalIdentifier: FOUND_VENUE_DESCRIPTION_FIELD_UNIVERSAL_IDENTIFIER,
      position: 8,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'e5ab3b05-110f-47ef-9b7e-b6e96f55f44f',
      fieldMetadataUniversalIdentifier: FOUND_VENUE_CONTACT_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
      position: 9,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'b1d23f1f-e829-4bf2-b333-274266eb8bd7',
      fieldMetadataUniversalIdentifier: FOUND_VENUE_VENUE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 10,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '35eacd93-c48c-447b-a8ce-c48a9e10bf5f',
      fieldMetadataUniversalIdentifier: FOUND_VENUE_ZONE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 11,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '8a4a7fc2-f2cf-4d00-9f84-1f569194bf43',
      fieldMetadataUniversalIdentifier: FOUND_VENUE_EMAIL_FIELD_UNIVERSAL_IDENTIFIER,
      position: 12,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '3b8ff2bc-2350-44b8-952c-0b621b73861d',
      fieldMetadataUniversalIdentifier: FOUND_VENUE_PHONE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 13,
      isVisible: true,
      size: 160
    }
  ],
  sorts: [
    {
      universalIdentifier: 'ef92d529-2cf2-42c8-80ff-3c411caeaceb',
      fieldMetadataUniversalIdentifier: FOUND_VENUE_RATING_FIELD_UNIVERSAL_IDENTIFIER,
      direction: 'ASC'
    },
    {
      universalIdentifier: '83f51cbb-bb88-4a14-bfbc-2ce36fe266ca',
      fieldMetadataUniversalIdentifier: FOUND_VENUE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      direction: 'ASC'
    }
  ]
});
