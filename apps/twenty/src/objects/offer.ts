import {
  OFFER_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  OFFER_OPPORTUNITY_FIELD_UNIVERSAL_IDENTIFIER,
  OFFER_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
  OFFER_TERMS_FIELD_UNIVERSAL_IDENTIFIER,
  OFFER_UNIVERSAL_IDENTIFIER,
  OFFER_VALID_UNTIL_FIELD_UNIVERSAL_IDENTIFIER,
  OFFER_VERSION_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/offer';
import { OPPORTUNITY_OFFERS_FIELD_UNIVERSAL_IDENTIFIER } from 'src/constants/opportunity';
import {
  defineObject,
  FieldType,
  OnDeleteAction,
  RelationType,
  STANDARD_OBJECT
} from 'twenty-sdk/define';

export default defineObject({
  universalIdentifier: OFFER_UNIVERSAL_IDENTIFIER,
  nameSingular: 'offer',
  namePlural: 'offers',
  labelSingular: 'Offerta',
  labelPlural: 'Offerte',
  description: 'Quello che proponiamo a un cliente, riga per riga.',
  icon: 'IconFileInvoice',
  labelIdentifierFieldMetadataUniversalIdentifier: OFFER_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  fields: [
    {
      universalIdentifier: OFFER_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'name',
      label: 'Nome',
      icon: 'IconAbc'
    },
    {
      universalIdentifier: OFFER_OPPORTUNITY_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.RELATION,
      name: 'opportunity',
      label: 'Trattativa',
      icon: 'IconTargetArrow',
      relationTargetObjectMetadataUniversalIdentifier:
        STANDARD_OBJECT.opportunity.universalIdentifier,
      relationTargetFieldMetadataUniversalIdentifier: OPPORTUNITY_OFFERS_FIELD_UNIVERSAL_IDENTIFIER,
      universalSettings: {
        relationType: RelationType.MANY_TO_ONE,
        onDelete: OnDeleteAction.SET_NULL,
        joinColumnName: 'opportunityId'
      }
    },
    {
      universalIdentifier: OFFER_VERSION_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.NUMBER,
      name: 'version',
      label: 'Versione',
      icon: 'IconVersions',
      defaultValue: 1,
      isUIEditable: false
    },
    {
      universalIdentifier: OFFER_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.SELECT,
      name: 'status',
      label: 'Stato',
      icon: 'IconProgress',
      options: [
        { value: 'DRAFT', label: 'Bozza', color: 'gray', position: 0 },
        { value: 'SENT', label: 'Inviata', color: 'blue', position: 1 },
        { value: 'ACCEPTED', label: 'Accettata', color: 'green', position: 2 },
        { value: 'SUPERSEDED', label: 'Superata', color: 'orange', position: 3 }
      ],
      defaultValue: "'DRAFT'",
      isUIEditable: false
    },
    {
      universalIdentifier: OFFER_VALID_UNTIL_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.DATE,
      name: 'validUntil',
      label: 'Valida fino al',
      icon: 'IconCalendarDue'
    },
    {
      universalIdentifier: OFFER_TERMS_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'terms',
      label: 'Condizioni',
      icon: 'IconFileText',
      universalSettings: { displayedMaxRows: 10 }
    }
  ]
});
