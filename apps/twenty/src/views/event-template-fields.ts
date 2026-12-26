import {
  EVENT_TEMPLATE_DESCRIPTION_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_TEMPLATE_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
  EVENT_TEMPLATE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_TEMPLATE_UNIVERSAL_IDENTIFIER
} from 'src/constants/event-template';
import { defineView } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: EVENT_TEMPLATE_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
  name: 'Modello di evento: campi',
  objectUniversalIdentifier: EVENT_TEMPLATE_UNIVERSAL_IDENTIFIER,
  type: 'FIELDS_WIDGET',
  icon: 'IconListDetails',
  position: 0,
  fields: [
    {
      universalIdentifier: '4263fdf4-d35d-49a3-a6f3-c0a6a7ec4276',
      fieldMetadataUniversalIdentifier: EVENT_TEMPLATE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 240
    },
    {
      universalIdentifier: '39dff082-72f5-4b62-aba2-5cbe72129a30',
      fieldMetadataUniversalIdentifier: EVENT_TEMPLATE_DESCRIPTION_FIELD_UNIVERSAL_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 160
    }
  ]
});
