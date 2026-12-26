import {
  APPROVAL_AMOUNT_FIELD_UNIVERSAL_IDENTIFIER,
  APPROVAL_APPROVED_AT_FIELD_UNIVERSAL_IDENTIFIER,
  APPROVAL_APPROVED_BY_MEMBER_ID_FIELD_UNIVERSAL_IDENTIFIER,
  APPROVAL_EXPIRES_AT_FIELD_UNIVERSAL_IDENTIFIER,
  APPROVAL_FINGERPRINT_FIELD_UNIVERSAL_IDENTIFIER,
  APPROVAL_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  APPROVAL_RECIPIENT_FIELD_UNIVERSAL_IDENTIFIER,
  APPROVAL_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
  APPROVAL_SUBJECT_ID_FIELD_UNIVERSAL_IDENTIFIER,
  APPROVAL_SUBJECT_TYPE_FIELD_UNIVERSAL_IDENTIFIER,
  APPROVAL_UNIVERSAL_IDENTIFIER,
  APPROVAL_USED_AT_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/approval';
import { defineObject, FieldType } from 'twenty-sdk/define';

export default defineObject({
  universalIdentifier: APPROVAL_UNIVERSAL_IDENTIFIER,
  nameSingular: 'approval',
  namePlural: 'approvals',
  labelSingular: 'Approvazione',
  labelPlural: 'Approvazioni',
  description: 'Un sì legato al contenuto esatto: se il contenuto cambia, non vale più.',
  icon: 'IconChecklist',
  isUICreatable: false,
  isUIEditable: false,
  disabledObjectPermissionActions: [
    'canCreateObjectRecords',
    'canUpdateObjectRecords',
    'canSoftDeleteObjectRecords',
    'canDestroyObjectRecords'
  ],
  labelIdentifierFieldMetadataUniversalIdentifier: APPROVAL_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  fields: [
    {
      universalIdentifier: APPROVAL_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'name',
      label: 'Nome',
      icon: 'IconAbc'
    },
    {
      universalIdentifier: APPROVAL_SUBJECT_TYPE_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.SELECT,
      name: 'subjectType',
      label: 'Tipo di oggetto',
      icon: 'IconBox',
      options: [{ value: 'OFFER', label: 'Offerta', color: 'gray', position: 0 }]
    },
    {
      universalIdentifier: APPROVAL_SUBJECT_ID_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'subjectId',
      label: 'Id dell’oggetto',
      icon: 'IconHash'
    },
    {
      universalIdentifier: APPROVAL_FINGERPRINT_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'fingerprint',
      label: 'Impronta',
      icon: 'IconFingerprint'
    },
    {
      universalIdentifier: APPROVAL_AMOUNT_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.CURRENCY,
      name: 'amount',
      label: 'Importo',
      icon: 'IconCurrencyEuro',
      universalSettings: { format: 'full', decimals: 2 },
      defaultValue: { amountMicros: null, currencyCode: "'EUR'" }
    },
    {
      universalIdentifier: APPROVAL_RECIPIENT_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'recipient',
      label: 'Destinatario',
      icon: 'IconMail'
    },
    {
      universalIdentifier: APPROVAL_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.SELECT,
      name: 'status',
      label: 'Stato',
      icon: 'IconProgress',
      options: [
        { value: 'REQUESTED', label: 'Richiesta', color: 'gray', position: 0 },
        { value: 'VALID', label: 'Valida', color: 'blue', position: 1 },
        { value: 'USED', label: 'Usata', color: 'green', position: 2 },
        { value: 'SUPERSEDED', label: 'Superata', color: 'orange', position: 3 },
        { value: 'REJECTED', label: 'Rifiutata', color: 'red', position: 4 }
      ]
    },
    {
      universalIdentifier: APPROVAL_EXPIRES_AT_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.DATE_TIME,
      name: 'expiresAt',
      label: 'Scade il',
      icon: 'IconClockExclamation'
    },
    {
      universalIdentifier: APPROVAL_APPROVED_BY_MEMBER_ID_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'approvedByMemberId',
      label: 'Id di chi ha approvato',
      icon: 'IconUser'
    },
    {
      universalIdentifier: APPROVAL_APPROVED_AT_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.DATE_TIME,
      name: 'approvedAt',
      label: 'Approvata il',
      icon: 'IconCheck'
    },
    {
      universalIdentifier: APPROVAL_USED_AT_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.DATE_TIME,
      name: 'usedAt',
      label: 'Usata il',
      icon: 'IconSend'
    }
  ]
});
