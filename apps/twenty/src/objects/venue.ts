import { COMPANY_MANAGED_VENUES_FIELD_UNIVERSAL_IDENTIFIER } from 'src/constants/company';
import {
  VENUE_CONSTRAINTS_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_LOCATION_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_MANAGER_COMPANY_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_SOURCE_URL_FIELD_UNIVERSAL_IDENTIFIER,
  VENUE_UNIVERSAL_IDENTIFIER,
  VENUE_VERIFIED_AT_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/venue';
import {
  defineObject,
  FieldType,
  OnDeleteAction,
  RelationType,
  STANDARD_OBJECT
} from 'twenty-sdk/define';

export default defineObject({
  universalIdentifier: VENUE_UNIVERSAL_IDENTIFIER,
  nameSingular: 'venue',
  namePlural: 'venues',
  labelSingular: 'Sede',
  labelPlural: 'Sedi',
  description: 'Un luogo che può ospitare eventi.',
  icon: 'IconBuildingCastle',
  labelIdentifierFieldMetadataUniversalIdentifier: VENUE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  fields: [
    {
      universalIdentifier: VENUE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'name',
      label: 'Nome',
      icon: 'IconAbc'
    },
    {
      universalIdentifier: VENUE_LOCATION_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.ADDRESS,
      name: 'location',
      label: 'Indirizzo',
      icon: 'IconMap'
    },
    {
      universalIdentifier: VENUE_CONSTRAINTS_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'constraints',
      label: 'Vincoli',
      icon: 'IconAlertTriangle',
      universalSettings: { displayedMaxRows: 5 }
    },
    {
      universalIdentifier: VENUE_SOURCE_URL_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.LINKS,
      name: 'sourceUrl',
      label: 'Fonte',
      icon: 'IconLink'
    },
    {
      universalIdentifier: VENUE_VERIFIED_AT_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.DATE,
      name: 'verifiedAt',
      label: 'Verificata il',
      icon: 'IconCalendarCheck'
    },
    {
      universalIdentifier: VENUE_MANAGER_COMPANY_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.RELATION,
      name: 'managerCompany',
      label: 'Azienda che la gestisce',
      icon: 'IconBuildingSkyscraper',
      relationTargetObjectMetadataUniversalIdentifier: STANDARD_OBJECT.company.universalIdentifier,
      relationTargetFieldMetadataUniversalIdentifier:
        COMPANY_MANAGED_VENUES_FIELD_UNIVERSAL_IDENTIFIER,
      universalSettings: {
        relationType: RelationType.MANY_TO_ONE,
        onDelete: OnDeleteAction.SET_NULL,
        joinColumnName: 'managerCompanyId'
      }
    }
  ]
});
