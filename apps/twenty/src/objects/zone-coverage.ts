import { COMPANY_ZONES_FIELD_UNIVERSAL_IDENTIFIER } from 'src/constants/company';
import { PERSON_ZONES_FIELD_UNIVERSAL_IDENTIFIER } from 'src/constants/person';
import {
  SUPPLIER_UNIVERSAL_IDENTIFIER,
  SUPPLIER_ZONES_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/supplier';
import {
  VENUE_UNIVERSAL_IDENTIFIER,
  VENUE_ZONES_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/venue';
import {
  ZONE_COVERAGES_FIELD_UNIVERSAL_IDENTIFIER,
  ZONE_UNIVERSAL_IDENTIFIER
} from 'src/constants/zone';
import {
  ZONE_COVERAGE_COMPANY_FIELD_UNIVERSAL_IDENTIFIER,
  ZONE_COVERAGE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  ZONE_COVERAGE_PERSON_FIELD_UNIVERSAL_IDENTIFIER,
  ZONE_COVERAGE_SUPPLIER_FIELD_UNIVERSAL_IDENTIFIER,
  ZONE_COVERAGE_UNIVERSAL_IDENTIFIER,
  ZONE_COVERAGE_VENUE_FIELD_UNIVERSAL_IDENTIFIER,
  ZONE_COVERAGE_ZONE_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/zone-coverage';
import {
  defineObject,
  FieldType,
  OnDeleteAction,
  RelationType,
  STANDARD_OBJECT
} from 'twenty-sdk/define';

export default defineObject({
  universalIdentifier: ZONE_COVERAGE_UNIVERSAL_IDENTIFIER,
  nameSingular: 'zoneCoverage',
  namePlural: 'zoneCoverages',
  labelSingular: 'Copertura',
  labelPlural: 'Coperture',
  description: 'Una zona coperta da una sede, un fornitore, un’azienda o una persona.',
  icon: 'IconMapPins',
  labelIdentifierFieldMetadataUniversalIdentifier: ZONE_COVERAGE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  fields: [
    {
      universalIdentifier: ZONE_COVERAGE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'name',
      label: 'Nota',
      icon: 'IconAbc'
    },
    {
      universalIdentifier: ZONE_COVERAGE_ZONE_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.RELATION,
      name: 'zone',
      label: 'Zona',
      icon: 'IconMapPin',
      relationTargetObjectMetadataUniversalIdentifier: ZONE_UNIVERSAL_IDENTIFIER,
      relationTargetFieldMetadataUniversalIdentifier: ZONE_COVERAGES_FIELD_UNIVERSAL_IDENTIFIER,
      universalSettings: {
        relationType: RelationType.MANY_TO_ONE,
        onDelete: OnDeleteAction.CASCADE,
        joinColumnName: 'zoneId'
      }
    },
    {
      universalIdentifier: ZONE_COVERAGE_VENUE_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.RELATION,
      name: 'venue',
      label: 'Sede',
      icon: 'IconBuildingCastle',
      relationTargetObjectMetadataUniversalIdentifier: VENUE_UNIVERSAL_IDENTIFIER,
      relationTargetFieldMetadataUniversalIdentifier: VENUE_ZONES_FIELD_UNIVERSAL_IDENTIFIER,
      universalSettings: {
        relationType: RelationType.MANY_TO_ONE,
        onDelete: OnDeleteAction.CASCADE,
        joinColumnName: 'venueId'
      }
    },
    {
      universalIdentifier: ZONE_COVERAGE_SUPPLIER_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.RELATION,
      name: 'supplier',
      label: 'Fornitore',
      icon: 'IconTruckDelivery',
      relationTargetObjectMetadataUniversalIdentifier: SUPPLIER_UNIVERSAL_IDENTIFIER,
      relationTargetFieldMetadataUniversalIdentifier: SUPPLIER_ZONES_FIELD_UNIVERSAL_IDENTIFIER,
      universalSettings: {
        relationType: RelationType.MANY_TO_ONE,
        onDelete: OnDeleteAction.CASCADE,
        joinColumnName: 'supplierId'
      }
    },
    {
      universalIdentifier: ZONE_COVERAGE_COMPANY_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.RELATION,
      name: 'company',
      label: 'Azienda',
      icon: 'IconBuildingSkyscraper',
      relationTargetObjectMetadataUniversalIdentifier: STANDARD_OBJECT.company.universalIdentifier,
      relationTargetFieldMetadataUniversalIdentifier: COMPANY_ZONES_FIELD_UNIVERSAL_IDENTIFIER,
      universalSettings: {
        relationType: RelationType.MANY_TO_ONE,
        onDelete: OnDeleteAction.CASCADE,
        joinColumnName: 'companyId'
      }
    },
    {
      universalIdentifier: ZONE_COVERAGE_PERSON_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.RELATION,
      name: 'person',
      label: 'Persona',
      icon: 'IconUser',
      relationTargetObjectMetadataUniversalIdentifier: STANDARD_OBJECT.person.universalIdentifier,
      relationTargetFieldMetadataUniversalIdentifier: PERSON_ZONES_FIELD_UNIVERSAL_IDENTIFIER,
      universalSettings: {
        relationType: RelationType.MANY_TO_ONE,
        onDelete: OnDeleteAction.CASCADE,
        joinColumnName: 'personId'
      }
    }
  ]
});
