import {
  EVENT_TEMPLATE_DESCRIPTION_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_TEMPLATE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_TEMPLATE_UNIVERSAL_IDENTIFIER
} from 'src/constants/event-template';
import { defineView } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: '42f1ff1a-94ec-4cd9-adb1-44736b6e5615',
  name: 'Modelli di evento',
  objectUniversalIdentifier: EVENT_TEMPLATE_UNIVERSAL_IDENTIFIER,
  type: 'TABLE',
  icon: 'IconTemplate',
  position: 0,
  fields: [
    {
      universalIdentifier: '7b944c3b-648f-4102-95c7-657f2010d3f9',
      fieldMetadataUniversalIdentifier: EVENT_TEMPLATE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 240
    },
    {
      universalIdentifier: '64b57b81-9cab-48f8-983b-be6ee3782bb6',
      fieldMetadataUniversalIdentifier: EVENT_TEMPLATE_DESCRIPTION_FIELD_UNIVERSAL_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 160
    }
  ]
});
