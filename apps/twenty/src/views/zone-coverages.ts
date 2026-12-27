import { ZONE_COVERAGES_VIEW_UNIVERSAL_IDENTIFIER } from 'src/constants/zone';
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
  universalIdentifier: ZONE_COVERAGES_VIEW_UNIVERSAL_IDENTIFIER,
  name: 'Chi la copre',
  objectUniversalIdentifier: ZONE_COVERAGE_UNIVERSAL_IDENTIFIER,
  type: 'TABLE_WIDGET',
  icon: 'IconMapPins',
  position: 0,
  fields: [
    {
      universalIdentifier: '7271277f-4800-4d81-aa8c-b1fcfa9f86df',
      fieldMetadataUniversalIdentifier: ZONE_COVERAGE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'ac5a5feb-93e4-4868-a6f9-6b37b63b8f0c',
      fieldMetadataUniversalIdentifier: ZONE_COVERAGE_VENUE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'db494e96-b306-422c-af02-fe61cc6a3098',
      fieldMetadataUniversalIdentifier: ZONE_COVERAGE_SUPPLIER_FIELD_UNIVERSAL_IDENTIFIER,
      position: 2,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '6cba9b63-1672-4f9d-ac66-4ccd0d3582fb',
      fieldMetadataUniversalIdentifier: ZONE_COVERAGE_COMPANY_FIELD_UNIVERSAL_IDENTIFIER,
      position: 3,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '77eac4d0-8d39-45f0-abe7-c743aff52d2c',
      fieldMetadataUniversalIdentifier: ZONE_COVERAGE_PERSON_FIELD_UNIVERSAL_IDENTIFIER,
      position: 4,
      isVisible: true,
      size: 160
    }
  ],
  filters: [
    {
      universalIdentifier: 'e62d387d-02f5-4d8a-b921-7fc2b294e8e4',
      fieldMetadataUniversalIdentifier: ZONE_COVERAGE_ZONE_FIELD_UNIVERSAL_IDENTIFIER,
      operand: 'IS',
      value: { selectedRecordIds: [], isCurrentRecordSelected: true }
    }
  ]
});
