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
  universalIdentifier: '5b415c32-dc2f-42e3-95ac-fdd3ebd1d11f',
  name: 'Fornitori',
  objectUniversalIdentifier: SUPPLIER_UNIVERSAL_IDENTIFIER,
  type: 'TABLE',
  icon: 'IconTruckDelivery',
  position: 0,
  fields: [
    {
      universalIdentifier: '5526ac63-e66c-46dd-97d8-c4b2807ef8ee',
      fieldMetadataUniversalIdentifier: SUPPLIER_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 240
    },
    {
      universalIdentifier: '0537fc5f-c0ec-4461-8130-7488c521e0de',
      fieldMetadataUniversalIdentifier: SUPPLIER_CATEGORY_FIELD_UNIVERSAL_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '91502261-2a07-4ee9-9faa-9493c501dd21',
      fieldMetadataUniversalIdentifier: SUPPLIER_CONTACT_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
      position: 2,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'b32e460f-2230-4f13-a97f-8bbce3282b80',
      fieldMetadataUniversalIdentifier: SUPPLIER_ZONES_FIELD_UNIVERSAL_IDENTIFIER,
      position: 3,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '0170ae77-80e3-48d5-aa9c-a18244519099',
      fieldMetadataUniversalIdentifier: SUPPLIER_COMPANY_FIELD_UNIVERSAL_IDENTIFIER,
      position: 4,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '9c624e81-87de-4474-bc42-2ad5b84f4364',
      fieldMetadataUniversalIdentifier: SUPPLIER_PERSON_FIELD_UNIVERSAL_IDENTIFIER,
      position: 5,
      isVisible: true,
      size: 160
    }
  ]
});
