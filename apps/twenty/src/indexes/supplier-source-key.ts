import {
  SUPPLIER_SOURCE_KEY_FIELD_UNIVERSAL_IDENTIFIER,
  SUPPLIER_UNIVERSAL_IDENTIFIER
} from 'src/constants/supplier';
import { defineIndex } from 'twenty-sdk/define';

/** Lets a search that runs again find the same supplier without adding it twice. */
export default defineIndex({
  universalIdentifier: '08cbbb04-8a02-4ac0-b140-6d922920975c',
  objectUniversalIdentifier: SUPPLIER_UNIVERSAL_IDENTIFIER,
  isUnique: true,
  fields: [
    {
      universalIdentifier: '828b36b1-d137-41a6-ac87-d4064a775064',
      fieldUniversalIdentifier: SUPPLIER_SOURCE_KEY_FIELD_UNIVERSAL_IDENTIFIER
    }
  ]
});
