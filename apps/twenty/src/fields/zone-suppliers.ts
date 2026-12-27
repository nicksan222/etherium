import {
  SUPPLIER_UNIVERSAL_IDENTIFIER,
  SUPPLIER_ZONE_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/supplier';
import {
  ZONE_SUPPLIERS_FIELD_UNIVERSAL_IDENTIFIER,
  ZONE_UNIVERSAL_IDENTIFIER
} from 'src/constants/zone';
import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  objectUniversalIdentifier: ZONE_UNIVERSAL_IDENTIFIER,
  universalIdentifier: ZONE_SUPPLIERS_FIELD_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'suppliers',
  label: 'Fornitori',
  icon: 'IconTruckDelivery',
  relationTargetObjectMetadataUniversalIdentifier: SUPPLIER_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier: SUPPLIER_ZONE_FIELD_UNIVERSAL_IDENTIFIER,
  universalSettings: { relationType: RelationType.ONE_TO_MANY }
});
