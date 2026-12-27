import {
  SERVICE_CATEGORY_SUPPLIERS_FIELD_UNIVERSAL_IDENTIFIER,
  SERVICE_CATEGORY_UNIVERSAL_IDENTIFIER
} from 'src/constants/service-category';
import {
  SUPPLIER_CATEGORY_FIELD_UNIVERSAL_IDENTIFIER,
  SUPPLIER_UNIVERSAL_IDENTIFIER
} from 'src/constants/supplier';
import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  objectUniversalIdentifier: SERVICE_CATEGORY_UNIVERSAL_IDENTIFIER,
  universalIdentifier: SERVICE_CATEGORY_SUPPLIERS_FIELD_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'suppliers',
  label: 'Fornitori',
  icon: 'IconTruckDelivery',
  relationTargetObjectMetadataUniversalIdentifier: SUPPLIER_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier: SUPPLIER_CATEGORY_FIELD_UNIVERSAL_IDENTIFIER,
  universalSettings: { relationType: RelationType.ONE_TO_MANY }
});
