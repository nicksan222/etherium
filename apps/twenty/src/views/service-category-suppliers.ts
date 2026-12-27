import { SERVICE_CATEGORY_SUPPLIERS_VIEW_UNIVERSAL_IDENTIFIER } from 'src/constants/service-category';
import {
  SUPPLIER_CATEGORY_FIELD_UNIVERSAL_IDENTIFIER,
  SUPPLIER_COMPANY_FIELD_UNIVERSAL_IDENTIFIER,
  SUPPLIER_CONTACT_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
  SUPPLIER_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  SUPPLIER_PERSON_FIELD_UNIVERSAL_IDENTIFIER,
  SUPPLIER_UNIVERSAL_IDENTIFIER,
  SUPPLIER_ZONES_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/supplier';
import { defineView } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: SERVICE_CATEGORY_SUPPLIERS_VIEW_UNIVERSAL_IDENTIFIER,
  name: 'Fornitori',
  objectUniversalIdentifier: SUPPLIER_UNIVERSAL_IDENTIFIER,
  type: 'TABLE_WIDGET',
  icon: 'IconTruckDelivery',
  position: 0,
  fields: [
    {
      universalIdentifier: '000523fd-2292-42bc-93f0-f904d7508bd0',
      fieldMetadataUniversalIdentifier: SUPPLIER_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 220
    },
    {
      universalIdentifier: '07b2d781-c88c-495c-9101-61571abbf958',
      fieldMetadataUniversalIdentifier: SUPPLIER_CONTACT_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: 'e5ffdc03-fd3b-4bc8-9dcf-e4b8dce1e097',
      fieldMetadataUniversalIdentifier: SUPPLIER_ZONES_FIELD_UNIVERSAL_IDENTIFIER,
      position: 2,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: '271dbd99-10a4-4f80-a008-bdf41636fb81',
      fieldMetadataUniversalIdentifier: SUPPLIER_COMPANY_FIELD_UNIVERSAL_IDENTIFIER,
      position: 3,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: '0e21a9a8-0edb-4cd4-be91-1bc9f864b084',
      fieldMetadataUniversalIdentifier: SUPPLIER_PERSON_FIELD_UNIVERSAL_IDENTIFIER,
      position: 4,
      isVisible: true,
      size: 150
    }
  ],
  filters: [
    {
      universalIdentifier: '9f9a6138-3098-4c7f-80cd-9e38291b7d4a',
      fieldMetadataUniversalIdentifier: SUPPLIER_CATEGORY_FIELD_UNIVERSAL_IDENTIFIER,
      operand: 'IS',
      value: { selectedRecordIds: [], isCurrentRecordSelected: true }
    }
  ],
  sorts: [
    {
      universalIdentifier: 'dc1dde0c-459b-41bf-a90a-6440440f698b',
      fieldMetadataUniversalIdentifier: SUPPLIER_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      direction: 'ASC'
    }
  ]
});
