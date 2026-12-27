import {
  SUPPLIER_CATEGORY_FIELD_UNIVERSAL_IDENTIFIER,
  SUPPLIER_COMPANY_FIELD_UNIVERSAL_IDENTIFIER,
  SUPPLIER_CONTACT_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
  SUPPLIER_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
  SUPPLIER_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  SUPPLIER_PERSON_FIELD_UNIVERSAL_IDENTIFIER,
  SUPPLIER_SOURCE_URL_FIELD_UNIVERSAL_IDENTIFIER,
  SUPPLIER_TERMS_FIELD_UNIVERSAL_IDENTIFIER,
  SUPPLIER_UNIVERSAL_IDENTIFIER,
  SUPPLIER_ZONES_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/supplier';
import { defineView } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: SUPPLIER_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
  name: 'Fornitore: campi',
  objectUniversalIdentifier: SUPPLIER_UNIVERSAL_IDENTIFIER,
  type: 'FIELDS_WIDGET',
  icon: 'IconListDetails',
  position: 0,
  fields: [
    {
      universalIdentifier: 'a5f8cfc5-c363-4e95-b0b1-4e4d15e49917',
      fieldMetadataUniversalIdentifier: SUPPLIER_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 240
    },
    {
      universalIdentifier: 'e69a3c20-ef90-4f2e-a746-0175dd2e6ba0',
      fieldMetadataUniversalIdentifier: SUPPLIER_CATEGORY_FIELD_UNIVERSAL_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '8be6cd6b-c3de-4721-adcc-1f4977ff8a17',
      fieldMetadataUniversalIdentifier: SUPPLIER_COMPANY_FIELD_UNIVERSAL_IDENTIFIER,
      position: 2,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '9241b047-13b3-445e-ab1c-2b5f1c50e23d',
      fieldMetadataUniversalIdentifier: SUPPLIER_PERSON_FIELD_UNIVERSAL_IDENTIFIER,
      position: 3,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '4060c1e9-1602-4162-8427-0c7957f1b002',
      fieldMetadataUniversalIdentifier: SUPPLIER_ZONES_FIELD_UNIVERSAL_IDENTIFIER,
      position: 4,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '9f590311-2aa6-411b-b483-5b2a7b62caa6',
      fieldMetadataUniversalIdentifier: SUPPLIER_CONTACT_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
      position: 5,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'b8da5533-3461-4aea-a0e2-d15f45a96fd6',
      fieldMetadataUniversalIdentifier: SUPPLIER_TERMS_FIELD_UNIVERSAL_IDENTIFIER,
      position: 6,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '0af9add0-32ab-4ec2-9c4a-eb53f1fc546f',
      fieldMetadataUniversalIdentifier: SUPPLIER_SOURCE_URL_FIELD_UNIVERSAL_IDENTIFIER,
      position: 7,
      isVisible: true,
      size: 160
    }
  ]
});
