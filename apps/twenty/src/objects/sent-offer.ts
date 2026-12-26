import {
  OFFER_SENT_OFFERS_FIELD_UNIVERSAL_IDENTIFIER,
  OFFER_UNIVERSAL_IDENTIFIER
} from 'src/constants/offer';
import {
  SENT_OFFER_DOCUMENT_FIELD_UNIVERSAL_IDENTIFIER,
  SENT_OFFER_FINGERPRINT_FIELD_UNIVERSAL_IDENTIFIER,
  SENT_OFFER_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  SENT_OFFER_OFFER_FIELD_UNIVERSAL_IDENTIFIER,
  SENT_OFFER_RECIPIENT_FIELD_UNIVERSAL_IDENTIFIER,
  SENT_OFFER_SENT_AT_FIELD_UNIVERSAL_IDENTIFIER,
  SENT_OFFER_SENT_BY_MEMBER_ID_FIELD_UNIVERSAL_IDENTIFIER,
  SENT_OFFER_SNAPSHOT_FIELD_UNIVERSAL_IDENTIFIER,
  SENT_OFFER_UNIVERSAL_IDENTIFIER,
  SENT_OFFER_VALID_UNTIL_FIELD_UNIVERSAL_IDENTIFIER,
  SENT_OFFER_VERSION_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/sent-offer';
import { defineObject, FieldType, OnDeleteAction, RelationType } from 'twenty-sdk/define';

export default defineObject({
  universalIdentifier: SENT_OFFER_UNIVERSAL_IDENTIFIER,
  nameSingular: 'sentOffer',
  namePlural: 'sentOffers',
  labelSingular: 'Offerta inviata',
  labelPlural: 'Offerte inviate',
  description: 'La copia esatta di un’offerta inviata. Non cambia più.',
  icon: 'IconMailForward',
  isUICreatable: false,
  isUIEditable: false,
  disabledObjectPermissionActions: [
    'canCreateObjectRecords',
    'canUpdateObjectRecords',
    'canSoftDeleteObjectRecords',
    'canDestroyObjectRecords'
  ],
  labelIdentifierFieldMetadataUniversalIdentifier: SENT_OFFER_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  fields: [
    {
      universalIdentifier: SENT_OFFER_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'name',
      label: 'Nome',
      icon: 'IconAbc'
    },
    {
      universalIdentifier: SENT_OFFER_OFFER_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.RELATION,
      name: 'offer',
      label: 'Offerta',
      icon: 'IconFileInvoice',
      relationTargetObjectMetadataUniversalIdentifier: OFFER_UNIVERSAL_IDENTIFIER,
      relationTargetFieldMetadataUniversalIdentifier: OFFER_SENT_OFFERS_FIELD_UNIVERSAL_IDENTIFIER,
      universalSettings: {
        relationType: RelationType.MANY_TO_ONE,
        onDelete: OnDeleteAction.SET_NULL,
        joinColumnName: 'offerId'
      }
    },
    {
      universalIdentifier: SENT_OFFER_VERSION_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.NUMBER,
      name: 'version',
      label: 'Versione',
      icon: 'IconVersions'
    },
    {
      universalIdentifier: SENT_OFFER_DOCUMENT_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.FILES,
      name: 'document',
      label: 'Documento',
      icon: 'IconFileText',
      universalSettings: { maxNumberOfValues: 1 }
    },
    {
      universalIdentifier: SENT_OFFER_RECIPIENT_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'recipient',
      label: 'Destinatario',
      icon: 'IconMail'
    },
    {
      universalIdentifier: SENT_OFFER_VALID_UNTIL_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.DATE,
      name: 'validUntil',
      label: 'Valida fino al',
      icon: 'IconCalendarDue'
    },
    {
      universalIdentifier: SENT_OFFER_SENT_AT_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.DATE_TIME,
      name: 'sentAt',
      label: 'Inviata il',
      icon: 'IconSend'
    },
    {
      universalIdentifier: SENT_OFFER_SENT_BY_MEMBER_ID_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'sentByMemberId',
      label: 'Id di chi ha inviato',
      icon: 'IconUser'
    },
    {
      universalIdentifier: SENT_OFFER_SNAPSHOT_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.RAW_JSON,
      name: 'snapshot',
      label: 'Contenuto',
      icon: 'IconBraces'
    },
    {
      universalIdentifier: SENT_OFFER_FINGERPRINT_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'fingerprint',
      label: 'Impronta',
      icon: 'IconFingerprint'
    }
  ]
});
