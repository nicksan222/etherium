import { COMPANY_SUPPLIERS_FIELD_UNIVERSAL_IDENTIFIER } from 'src/constants/company';
import {
  SUPPLIER_COMPANY_FIELD_UNIVERSAL_IDENTIFIER,
  SUPPLIER_UNIVERSAL_IDENTIFIER
} from 'src/constants/supplier';
import { defineField, FieldType, RelationType, STANDARD_OBJECT } from 'twenty-sdk/define';

export default defineField({
  objectUniversalIdentifier: STANDARD_OBJECT.company.universalIdentifier,
  universalIdentifier: COMPANY_SUPPLIERS_FIELD_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'suppliers',
  label: 'Servizi offerti',
  icon: 'IconTruckDelivery',
  relationTargetObjectMetadataUniversalIdentifier: SUPPLIER_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier: SUPPLIER_COMPANY_FIELD_UNIVERSAL_IDENTIFIER,
  universalSettings: { relationType: RelationType.ONE_TO_MANY }
});
