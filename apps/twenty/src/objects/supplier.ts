import { COMPANY_SUPPLIERS_FIELD_UNIVERSAL_IDENTIFIER } from 'src/constants/company';
import { CONTACT_STATUS_OPTIONS } from 'src/constants/contact-status';
import { PERSON_SUPPLIERS_FIELD_UNIVERSAL_IDENTIFIER } from 'src/constants/person';
import {
  SERVICE_CATEGORY_SUPPLIERS_FIELD_UNIVERSAL_IDENTIFIER,
  SERVICE_CATEGORY_UNIVERSAL_IDENTIFIER
} from 'src/constants/service-category';
import {
  SUPPLIER_CATEGORY_FIELD_UNIVERSAL_IDENTIFIER,
  SUPPLIER_COMPANY_FIELD_UNIVERSAL_IDENTIFIER,
  SUPPLIER_CONTACT_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
  SUPPLIER_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  SUPPLIER_PERSON_FIELD_UNIVERSAL_IDENTIFIER,
  SUPPLIER_SOURCE_KEY_FIELD_UNIVERSAL_IDENTIFIER,
  SUPPLIER_SOURCE_URL_FIELD_UNIVERSAL_IDENTIFIER,
  SUPPLIER_TERMS_FIELD_UNIVERSAL_IDENTIFIER,
  SUPPLIER_UNIVERSAL_IDENTIFIER,
  SUPPLIER_ZONE_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/supplier';
import {
  ZONE_SUPPLIERS_FIELD_UNIVERSAL_IDENTIFIER,
  ZONE_UNIVERSAL_IDENTIFIER
} from 'src/constants/zone';
import {
  defineObject,
  FieldType,
  OnDeleteAction,
  RelationType,
  STANDARD_OBJECT
} from 'twenty-sdk/define';

export default defineObject({
  universalIdentifier: SUPPLIER_UNIVERSAL_IDENTIFIER,
  nameSingular: 'supplier',
  namePlural: 'suppliers',
  labelSingular: 'Fornitore',
  labelPlural: 'Fornitori',
  description:
    'Un servizio che un’azienda o una persona offre. Chi ne offre diversi ha una scheda per ciascuno.',
  icon: 'IconTruckDelivery',
  labelIdentifierFieldMetadataUniversalIdentifier: SUPPLIER_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  fields: [
    {
      universalIdentifier: SUPPLIER_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'name',
      label: 'Nome',
      icon: 'IconAbc'
    },
    {
      universalIdentifier: SUPPLIER_CATEGORY_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.RELATION,
      name: 'category',
      label: 'Categoria',
      icon: 'IconCategory',
      relationTargetObjectMetadataUniversalIdentifier: SERVICE_CATEGORY_UNIVERSAL_IDENTIFIER,
      relationTargetFieldMetadataUniversalIdentifier:
        SERVICE_CATEGORY_SUPPLIERS_FIELD_UNIVERSAL_IDENTIFIER,
      universalSettings: {
        relationType: RelationType.MANY_TO_ONE,
        onDelete: OnDeleteAction.SET_NULL,
        joinColumnName: 'categoryId'
      }
    },
    {
      universalIdentifier: SUPPLIER_COMPANY_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.RELATION,
      name: 'company',
      label: 'Azienda',
      icon: 'IconBuildingSkyscraper',
      relationTargetObjectMetadataUniversalIdentifier: STANDARD_OBJECT.company.universalIdentifier,
      relationTargetFieldMetadataUniversalIdentifier: COMPANY_SUPPLIERS_FIELD_UNIVERSAL_IDENTIFIER,
      universalSettings: {
        relationType: RelationType.MANY_TO_ONE,
        onDelete: OnDeleteAction.SET_NULL,
        joinColumnName: 'companyId'
      }
    },
    {
      universalIdentifier: SUPPLIER_PERSON_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.RELATION,
      name: 'person',
      label: 'Persona',
      description: 'Il referente, o chi offre il servizio come privato',
      icon: 'IconUser',
      relationTargetObjectMetadataUniversalIdentifier: STANDARD_OBJECT.person.universalIdentifier,
      relationTargetFieldMetadataUniversalIdentifier: PERSON_SUPPLIERS_FIELD_UNIVERSAL_IDENTIFIER,
      universalSettings: {
        relationType: RelationType.MANY_TO_ONE,
        onDelete: OnDeleteAction.SET_NULL,
        joinColumnName: 'personId'
      }
    },
    {
      universalIdentifier: SUPPLIER_ZONE_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.RELATION,
      name: 'zone',
      label: 'Zona',
      description: 'Vuota se lavora ovunque',
      icon: 'IconMapPin',
      relationTargetObjectMetadataUniversalIdentifier: ZONE_UNIVERSAL_IDENTIFIER,
      relationTargetFieldMetadataUniversalIdentifier: ZONE_SUPPLIERS_FIELD_UNIVERSAL_IDENTIFIER,
      universalSettings: {
        relationType: RelationType.MANY_TO_ONE,
        onDelete: OnDeleteAction.SET_NULL,
        joinColumnName: 'zoneId'
      }
    },
    {
      universalIdentifier: SUPPLIER_CONTACT_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.SELECT,
      name: 'contactStatus',
      label: 'Contatto',
      description: 'Il rapporto in generale; la risposta per un evento sta nella richiesta',
      icon: 'IconAddressBook',
      options: CONTACT_STATUS_OPTIONS,
      defaultValue: "'TO_CONTACT'"
    },
    {
      universalIdentifier: SUPPLIER_TERMS_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'terms',
      label: 'Prezzi e condizioni',
      icon: 'IconFileText',
      universalSettings: { displayedMaxRows: 5 }
    },
    {
      universalIdentifier: SUPPLIER_SOURCE_URL_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.LINKS,
      name: 'sourceUrl',
      label: 'Fonte',
      icon: 'IconLink'
    },
    {
      universalIdentifier: SUPPLIER_SOURCE_KEY_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'sourceKey',
      label: 'Chiave di origine',
      description: 'Impedisce di aggiungere due volte lo stesso fornitore',
      icon: 'IconKey',
      isUIEditable: false
    }
  ]
});
