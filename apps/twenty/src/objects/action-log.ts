import {
  ACTION_LOG_ACTOR_KIND_FIELD_UNIVERSAL_IDENTIFIER,
  ACTION_LOG_ACTOR_MEMBER_ID_FIELD_UNIVERSAL_IDENTIFIER,
  ACTION_LOG_COMMAND_FIELD_UNIVERSAL_IDENTIFIER,
  ACTION_LOG_DELETE_AFTER_FIELD_UNIVERSAL_IDENTIFIER,
  ACTION_LOG_ERROR_CODE_FIELD_UNIVERSAL_IDENTIFIER,
  ACTION_LOG_FINISHED_AT_FIELD_UNIVERSAL_IDENTIFIER,
  ACTION_LOG_IDEMPOTENCY_KEY_FIELD_UNIVERSAL_IDENTIFIER,
  ACTION_LOG_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
  ACTION_LOG_SUBJECT_ID_FIELD_UNIVERSAL_IDENTIFIER,
  ACTION_LOG_SUBJECT_TYPE_FIELD_UNIVERSAL_IDENTIFIER,
  ACTION_LOG_UNIVERSAL_IDENTIFIER
} from 'src/constants/action-log';
import { defineObject, FieldType } from 'twenty-sdk/define';

export default defineObject({
  universalIdentifier: ACTION_LOG_UNIVERSAL_IDENTIFIER,
  nameSingular: 'actionLog',
  namePlural: 'actionLogs',
  labelSingular: 'Azione registrata',
  labelPlural: 'Registro azioni',
  description: 'Ogni comando critico, eseguito una volta sola. Nessun dato personale in chiaro.',
  icon: 'IconListCheck',
  isUICreatable: false,
  isUIEditable: false,
  disabledObjectPermissionActions: [
    'canCreateObjectRecords',
    'canUpdateObjectRecords',
    'canSoftDeleteObjectRecords',
    'canDestroyObjectRecords'
  ],
  labelIdentifierFieldMetadataUniversalIdentifier:
    ACTION_LOG_IDEMPOTENCY_KEY_FIELD_UNIVERSAL_IDENTIFIER,
  fields: [
    {
      universalIdentifier: ACTION_LOG_IDEMPOTENCY_KEY_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'idempotencyKey',
      label: 'Chiave',
      description: 'Impedisce di eseguire due volte lo stesso comando',
      icon: 'IconKey'
    },
    {
      universalIdentifier: ACTION_LOG_COMMAND_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'command',
      label: 'Comando',
      icon: 'IconTerminal'
    },
    {
      universalIdentifier: ACTION_LOG_ACTOR_KIND_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.SELECT,
      name: 'actorKind',
      label: 'Eseguito da',
      icon: 'IconUserCog',
      options: [
        { value: 'MEMBER', label: 'Persona', color: 'gray', position: 0 },
        { value: 'SYSTEM', label: 'Sistema', color: 'blue', position: 1 }
      ]
    },
    {
      universalIdentifier: ACTION_LOG_ACTOR_MEMBER_ID_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'actorMemberId',
      label: 'Id della persona',
      icon: 'IconUser'
    },
    {
      universalIdentifier: ACTION_LOG_SUBJECT_TYPE_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'subjectType',
      label: 'Tipo di oggetto',
      icon: 'IconBox'
    },
    {
      universalIdentifier: ACTION_LOG_SUBJECT_ID_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'subjectId',
      label: 'Id dell’oggetto',
      icon: 'IconHash'
    },
    {
      universalIdentifier: ACTION_LOG_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.SELECT,
      name: 'status',
      label: 'Stato',
      icon: 'IconProgress',
      options: [
        { value: 'STARTED', label: 'Iniziato', color: 'gray', position: 0 },
        { value: 'DONE', label: 'Riuscito', color: 'blue', position: 1 },
        { value: 'FAILED', label: 'Fallito', color: 'green', position: 2 }
      ]
    },
    {
      universalIdentifier: ACTION_LOG_ERROR_CODE_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'errorCode',
      label: 'Codice di errore',
      icon: 'IconAlertTriangle'
    },
    {
      universalIdentifier: ACTION_LOG_FINISHED_AT_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.DATE_TIME,
      name: 'finishedAt',
      label: 'Finito il',
      icon: 'IconClock'
    },
    {
      universalIdentifier: ACTION_LOG_DELETE_AFTER_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.DATE,
      name: 'deleteAfter',
      label: 'Da eliminare dopo il',
      icon: 'IconCalendarOff'
    }
  ]
});
