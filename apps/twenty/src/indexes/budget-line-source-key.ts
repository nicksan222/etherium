import {
  BUDGET_LINE_UNIVERSAL_IDENTIFIER,
  BUDGET_LINE_SOURCE_KEY_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/budget-line';
import { defineIndex } from 'twenty-sdk/define';

/** A template or an offer applied again finds its budget lines instead of adding them twice. */
export default defineIndex({
  universalIdentifier: 'ff35a52e-20ee-4941-a5f9-77c13e6aeeb6',
  objectUniversalIdentifier: BUDGET_LINE_UNIVERSAL_IDENTIFIER,
  isUnique: true,
  fields: [
    {
      universalIdentifier: '82aa67b5-8efc-473e-a332-a5ddf58ed7f0',
      fieldUniversalIdentifier: BUDGET_LINE_SOURCE_KEY_FIELD_UNIVERSAL_IDENTIFIER
    }
  ]
});
