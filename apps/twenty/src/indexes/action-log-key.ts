import {
  ACTION_LOG_IDEMPOTENCY_KEY_FIELD_UNIVERSAL_IDENTIFIER,
  ACTION_LOG_UNIVERSAL_IDENTIFIER
} from 'src/constants/action-log';
import { defineIndex } from 'twenty-sdk/define';

/** Lets only one of two simultaneous commands with the same key start. */
export default defineIndex({
  universalIdentifier: '7fce4b8b-1836-461b-8a6a-2084f84d98fe',
  objectUniversalIdentifier: ACTION_LOG_UNIVERSAL_IDENTIFIER,
  isUnique: true,
  fields: [
    {
      universalIdentifier: '5f6c38b9-3bc3-4f09-b798-78f1a2b63aa5',
      fieldUniversalIdentifier: ACTION_LOG_IDEMPOTENCY_KEY_FIELD_UNIVERSAL_IDENTIFIER
    }
  ]
});
