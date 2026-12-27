import {
  ZONE_COVERAGE_COMPANY_FIELD_UNIVERSAL_IDENTIFIER,
  ZONE_COVERAGE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  ZONE_COVERAGE_PERSON_FIELD_UNIVERSAL_IDENTIFIER,
  ZONE_COVERAGE_SUPPLIER_FIELD_UNIVERSAL_IDENTIFIER,
  ZONE_COVERAGE_UNIVERSAL_IDENTIFIER,
  ZONE_COVERAGE_VENUE_FIELD_UNIVERSAL_IDENTIFIER,
  ZONE_COVERAGE_ZONE_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/zone-coverage';
import { defineView } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: '48814316-70c6-4e05-a6da-fd9f67e74a4f',
  name: 'Coperture',
  objectUniversalIdentifier: ZONE_COVERAGE_UNIVERSAL_IDENTIFIER,
  type: 'TABLE',
  icon: 'IconMapPins',
  position: 0,
  fields: [
    {
      universalIdentifier: 'ce3ee636-a7ad-4bf4-8591-d9713181c079',
      fieldMetadataUniversalIdentifier: ZONE_COVERAGE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '36091d39-dd85-40bd-a0f8-e0b5ced19e6b',
      fieldMetadataUniversalIdentifier: ZONE_COVERAGE_ZONE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'ef4a2a22-ee35-490c-b924-9704928d6aa4',
      fieldMetadataUniversalIdentifier: ZONE_COVERAGE_VENUE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 2,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'ae157919-12e7-45f9-a60a-86370d329e85',
      fieldMetadataUniversalIdentifier: ZONE_COVERAGE_SUPPLIER_FIELD_UNIVERSAL_IDENTIFIER,
      position: 3,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '283cfff6-a284-43ed-8847-297bde278b66',
      fieldMetadataUniversalIdentifier: ZONE_COVERAGE_COMPANY_FIELD_UNIVERSAL_IDENTIFIER,
      position: 4,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '73039f45-44fb-4c41-986c-2b381d63ddbd',
      fieldMetadataUniversalIdentifier: ZONE_COVERAGE_PERSON_FIELD_UNIVERSAL_IDENTIFIER,
      position: 5,
      isVisible: true,
      size: 160
    }
  ]
});
