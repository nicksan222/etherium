import {
  TEMPLATE_ITEM_UNIVERSAL_IDENTIFIER,
  TEMPLATE_ITEM_KEY_FIELD_UNIVERSAL_IDENTIFIER,
  TEMPLATE_ITEM_TEMPLATE_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants/template-item';
import { defineIndex } from 'twenty-sdk/define';

/** The key names an item inside its template, for other items and for the tasks it creates. */
export default defineIndex({
  universalIdentifier: 'a524dcc2-c7b8-44f0-97d6-c306c059cb81',
  objectUniversalIdentifier: TEMPLATE_ITEM_UNIVERSAL_IDENTIFIER,
  isUnique: true,
  fields: [
    {
      universalIdentifier: '8dec0008-3f17-48b3-a2c4-559692937167',
      fieldUniversalIdentifier: TEMPLATE_ITEM_TEMPLATE_FIELD_UNIVERSAL_IDENTIFIER
    },
    {
      universalIdentifier: 'b5c19197-4220-44bc-9f62-df7457957b8b',
      fieldUniversalIdentifier: TEMPLATE_ITEM_KEY_FIELD_UNIVERSAL_IDENTIFIER
    }
  ]
});
