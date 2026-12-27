import {
  ZONE_COVERAGE_COMPANY_FIELD_UNIVERSAL_IDENTIFIER,
  ZONE_COVERAGE_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
  ZONE_COVERAGE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  ZONE_COVERAGE_PERSON_FIELD_UNIVERSAL_IDENTIFIER,
  ZONE_COVERAGE_SUPPLIER_FIELD_UNIVERSAL_IDENTIFIER,
  ZONE_COVERAGE_UNIVERSAL_IDENTIFIER,
  ZONE_COVERAGE_VENUE_FIELD_UNIVERSAL_IDENTIFIER,
  ZONE_COVERAGE_ZONE_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/zone-coverage';
import { defineView } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: ZONE_COVERAGE_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
  name: 'Copertura: campi',
  objectUniversalIdentifier: ZONE_COVERAGE_UNIVERSAL_IDENTIFIER,
  type: 'FIELDS_WIDGET',
  icon: 'IconMapPins',
  position: 0,
  fields: [
    {
      universalIdentifier: 'c216e291-d200-41ee-888b-ea6578f98be3',
      fieldMetadataUniversalIdentifier: ZONE_COVERAGE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '28078c45-1a47-4c28-9753-8a6aaa25364a',
      fieldMetadataUniversalIdentifier: ZONE_COVERAGE_ZONE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '7d35931f-c2d4-48dc-aa71-32e138807877',
      fieldMetadataUniversalIdentifier: ZONE_COVERAGE_VENUE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 2,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '5d7fe790-75a9-4888-9f97-927c21e9b8c3',
      fieldMetadataUniversalIdentifier: ZONE_COVERAGE_SUPPLIER_FIELD_UNIVERSAL_IDENTIFIER,
      position: 3,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'd7889cfd-1a18-408e-9138-a42c6fae1ad0',
      fieldMetadataUniversalIdentifier: ZONE_COVERAGE_COMPANY_FIELD_UNIVERSAL_IDENTIFIER,
      position: 4,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '86cf8d51-a512-4c5c-a423-e765e6723740',
      fieldMetadataUniversalIdentifier: ZONE_COVERAGE_PERSON_FIELD_UNIVERSAL_IDENTIFIER,
      position: 5,
      isVisible: true,
      size: 160
    }
  ]
});
