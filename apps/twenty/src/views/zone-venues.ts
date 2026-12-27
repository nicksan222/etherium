import {
  VENUE_CONTACT_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_LOCATION_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_MANAGER_COMPANY_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_MANAGER_PERSON_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_UNIVERSAL_IDENTIFIER,
  VENUE_ZONE_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/venue';
import { ZONE_VENUES_VIEW_UNIVERSAL_IDENTIFIER } from 'src/constants/zone';
import { defineView } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: ZONE_VENUES_VIEW_UNIVERSAL_IDENTIFIER,
  name: 'Sedi',
  objectUniversalIdentifier: VENUE_UNIVERSAL_IDENTIFIER,
  type: 'TABLE_WIDGET',
  icon: 'IconBuildingCastle',
  position: 0,
  fields: [
    {
      universalIdentifier: 'cbb91d1c-c28d-419b-8f5d-0df6ade79a3c',
      fieldMetadataUniversalIdentifier: VENUE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 220
    },
    {
      universalIdentifier: '01c9fa90-a6b4-41c2-9f0c-2cee9b1e6ab4',
      fieldMetadataUniversalIdentifier: VENUE_CONTACT_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: 'f1e831a3-73e0-468d-9345-76b8fff3bd68',
      fieldMetadataUniversalIdentifier: VENUE_LOCATION_FIELD_UNIVERSAL_IDENTIFIER,
      position: 2,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: 'f8ce5a66-4249-4ab2-9444-a06072dc227b',
      fieldMetadataUniversalIdentifier: VENUE_MANAGER_COMPANY_FIELD_UNIVERSAL_IDENTIFIER,
      position: 3,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: '3363446a-b183-4936-867d-971cdf50f0b2',
      fieldMetadataUniversalIdentifier: VENUE_MANAGER_PERSON_FIELD_UNIVERSAL_IDENTIFIER,
      position: 4,
      isVisible: true,
      size: 150
    }
  ],
  filters: [
    {
      universalIdentifier: 'f454a110-404d-4180-9529-ea03c1cf657f',
      fieldMetadataUniversalIdentifier: VENUE_ZONE_FIELD_UNIVERSAL_IDENTIFIER,
      operand: 'IS',
      value: { selectedRecordIds: [], isCurrentRecordSelected: true }
    }
  ],
  sorts: [
    {
      universalIdentifier: 'ed2981dd-cc49-4e8a-84d1-f7b596ea6744',
      fieldMetadataUniversalIdentifier: VENUE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      direction: 'ASC'
    }
  ]
});
