import {
  TEMPLATE_ITEM_DEPENDS_ON_KEY_FIELD_UNIVERSAL_IDENTIFIER,
  TEMPLATE_ITEM_DUE_OFFSET_DAYS_FIELD_UNIVERSAL_IDENTIFIER,
  TEMPLATE_ITEM_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
  TEMPLATE_ITEM_KEY_FIELD_UNIVERSAL_IDENTIFIER,
  TEMPLATE_ITEM_KIND_FIELD_UNIVERSAL_IDENTIFIER,
  TEMPLATE_ITEM_SORT_ORDER_FIELD_UNIVERSAL_IDENTIFIER,
  TEMPLATE_ITEM_TEMPLATE_FIELD_UNIVERSAL_IDENTIFIER,
  TEMPLATE_ITEM_TITLE_FIELD_UNIVERSAL_IDENTIFIER,
  TEMPLATE_ITEM_UNIVERSAL_IDENTIFIER
} from 'src/constants/template-item';
import { defineView } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: TEMPLATE_ITEM_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
  name: 'Voce del modello: campi',
  objectUniversalIdentifier: TEMPLATE_ITEM_UNIVERSAL_IDENTIFIER,
  type: 'FIELDS_WIDGET',
  icon: 'IconListDetails',
  position: 0,
  fields: [
    {
      universalIdentifier: 'c09dbf69-29ba-40fd-997b-d6422f226af1',
      fieldMetadataUniversalIdentifier: TEMPLATE_ITEM_TITLE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 240
    },
    {
      universalIdentifier: '3c462258-9a96-4e29-b2a9-bafc0b51863d',
      fieldMetadataUniversalIdentifier: TEMPLATE_ITEM_TEMPLATE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '28c52e90-dfea-4a53-8dc8-dc3445690b24',
      fieldMetadataUniversalIdentifier: TEMPLATE_ITEM_SORT_ORDER_FIELD_UNIVERSAL_IDENTIFIER,
      position: 2,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '7f9bbb0a-207f-488c-8395-dda7d83ac830',
      fieldMetadataUniversalIdentifier: TEMPLATE_ITEM_KIND_FIELD_UNIVERSAL_IDENTIFIER,
      position: 3,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '55323eed-4c54-4967-934c-1a824cdd425c',
      fieldMetadataUniversalIdentifier: TEMPLATE_ITEM_KEY_FIELD_UNIVERSAL_IDENTIFIER,
      position: 4,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '700266b0-911d-4ef5-ae22-5550ae3f71ec',
      fieldMetadataUniversalIdentifier: TEMPLATE_ITEM_DUE_OFFSET_DAYS_FIELD_UNIVERSAL_IDENTIFIER,
      position: 5,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'bdfb2f34-8e6a-421c-ba84-343b240a1cf7',
      fieldMetadataUniversalIdentifier: TEMPLATE_ITEM_DEPENDS_ON_KEY_FIELD_UNIVERSAL_IDENTIFIER,
      position: 6,
      isVisible: true,
      size: 160
    }
  ]
});
