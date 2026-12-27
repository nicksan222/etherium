import {
  SUPPLIER_CATEGORY_FIELD_UNIVERSAL_IDENTIFIER,
  SUPPLIER_COMPANY_FIELD_UNIVERSAL_IDENTIFIER,
  SUPPLIER_CONTACT_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
  SUPPLIER_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  SUPPLIER_PERSON_FIELD_UNIVERSAL_IDENTIFIER,
  SUPPLIER_UNIVERSAL_IDENTIFIER,
  SUPPLIER_ZONE_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/supplier';
import { ZONE_SUPPLIERS_VIEW_UNIVERSAL_IDENTIFIER } from 'src/constants/zone';
import { defineView } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: ZONE_SUPPLIERS_VIEW_UNIVERSAL_IDENTIFIER,
  name: 'Fornitori',
  objectUniversalIdentifier: SUPPLIER_UNIVERSAL_IDENTIFIER,
  type: 'TABLE_WIDGET',
  icon: 'IconTruckDelivery',
  position: 0,
  fields: [
    {
      universalIdentifier: '8bdf15cd-1fdc-460e-b5bd-1ef1afde0f14',
      fieldMetadataUniversalIdentifier: SUPPLIER_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 220
    },
    {
      universalIdentifier: 'c1499cc8-b94a-4af5-a25b-deb8ecc6c1c5',
      fieldMetadataUniversalIdentifier: SUPPLIER_CATEGORY_FIELD_UNIVERSAL_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: '6e8bb13e-efb1-4fbd-9708-82ec2bbef842',
      fieldMetadataUniversalIdentifier: SUPPLIER_CONTACT_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
      position: 2,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: 'faecc177-3159-4563-ab0e-d6118f57539c',
      fieldMetadataUniversalIdentifier: SUPPLIER_COMPANY_FIELD_UNIVERSAL_IDENTIFIER,
      position: 3,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: 'f918cfa8-01cf-4278-b74d-51ab5bcec293',
      fieldMetadataUniversalIdentifier: SUPPLIER_PERSON_FIELD_UNIVERSAL_IDENTIFIER,
      position: 4,
      isVisible: true,
      size: 150
    }
  ],
  filters: [
    {
      universalIdentifier: '1e0f9195-a480-46a4-bbaf-722f2bfe208f',
      fieldMetadataUniversalIdentifier: SUPPLIER_ZONE_FIELD_UNIVERSAL_IDENTIFIER,
      operand: 'IS',
      value: { selectedRecordIds: [], isCurrentRecordSelected: true }
    }
  ],
  sorts: [
    {
      universalIdentifier: '63ecc860-07ad-40c7-81cb-f72c7a688ea6',
      fieldMetadataUniversalIdentifier: SUPPLIER_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      direction: 'ASC'
    }
  ]
});
