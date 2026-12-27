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
import { VENUE_SEARCH_FOUND_VENUES_VIEW_UNIVERSAL_IDENTIFIER } from 'src/constants/venue-search';
import { defineView } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: VENUE_SEARCH_FOUND_VENUES_VIEW_UNIVERSAL_IDENTIFIER,
  name: 'Sedi trovate',
  objectUniversalIdentifier: FOUND_VENUE_UNIVERSAL_IDENTIFIER,
  type: 'TABLE_WIDGET',
  icon: 'IconMapSearch',
  position: 0,
  fields: [
    {
      universalIdentifier: '0d344157-b374-42d8-8ed2-614165ca7ebc',
      fieldMetadataUniversalIdentifier: FOUND_VENUE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 240
    },
    {
      universalIdentifier: 'a7f6fd0f-e450-4d66-b16b-1d3b38bf0763',
      fieldMetadataUniversalIdentifier: FOUND_VENUE_RATING_FIELD_UNIVERSAL_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '3d6bcc4b-c279-43f1-b24e-9023a3ea84ae',
      fieldMetadataUniversalIdentifier: FOUND_VENUE_STATE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 2,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '4035a107-7f7c-4b79-b12b-2a1d9dc61486',
      fieldMetadataUniversalIdentifier: FOUND_VENUE_MUNICIPALITY_FIELD_UNIVERSAL_IDENTIFIER,
      position: 3,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '840ae933-4f35-4717-b715-fbb65891e94e',
      fieldMetadataUniversalIdentifier: FOUND_VENUE_CAPACITY_FIELD_UNIVERSAL_IDENTIFIER,
      position: 4,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '53d506d3-fe52-4b17-a0b0-114060fb6145',
      fieldMetadataUniversalIdentifier: FOUND_VENUE_SOURCE_URL_FIELD_UNIVERSAL_IDENTIFIER,
      position: 5,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '071875f0-6150-4f55-9226-8d2f4d8ffd83',
      fieldMetadataUniversalIdentifier: FOUND_VENUE_IS_SOURCE_CHECKED_FIELD_UNIVERSAL_IDENTIFIER,
      position: 6,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'c817d749-f636-49c5-922d-a8614121c8eb',
      fieldMetadataUniversalIdentifier: FOUND_VENUE_DESCRIPTION_FIELD_UNIVERSAL_IDENTIFIER,
      position: 7,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '83f30660-2f27-4233-b71b-b8e7717fb266',
      fieldMetadataUniversalIdentifier: FOUND_VENUE_CONTACT_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
      position: 8,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '4b468f92-f1f6-45a8-81d2-88608baabf48',
      fieldMetadataUniversalIdentifier: FOUND_VENUE_VENUE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 9,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'c14b8baa-f39f-4826-9cb0-48312d87274e',
      fieldMetadataUniversalIdentifier: FOUND_VENUE_ZONE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 11,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '52d8684f-f832-42b4-aff0-80a505a0c3d0',
      fieldMetadataUniversalIdentifier: FOUND_VENUE_EMAIL_FIELD_UNIVERSAL_IDENTIFIER,
      position: 12,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'b0af201f-7758-4b6c-82a3-9196de446722',
      fieldMetadataUniversalIdentifier: FOUND_VENUE_PHONE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 13,
      isVisible: true,
      size: 160
    }
  ],
  filters: [
    {
      universalIdentifier: 'e28bb477-c189-4c3f-841c-a2d7792a8443',
      fieldMetadataUniversalIdentifier: FOUND_VENUE_VENUE_SEARCH_FIELD_UNIVERSAL_IDENTIFIER,
      operand: 'IS',
      value: { selectedRecordIds: [], isCurrentRecordSelected: true }
    }
  ],
  sorts: [
    {
      universalIdentifier: '26b52153-a5a3-4f7b-9069-5a2d7117fb39',
      fieldMetadataUniversalIdentifier: FOUND_VENUE_RATING_FIELD_UNIVERSAL_IDENTIFIER,
      direction: 'ASC'
    },
    {
      universalIdentifier: 'd59b6a45-5828-4a3a-a2de-1973acec8224',
      fieldMetadataUniversalIdentifier: FOUND_VENUE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      direction: 'ASC'
    }
  ]
});
