import {
  TEMPLATE_ITEM_DEPENDS_ON_KEY_FIELD_UNIVERSAL_IDENTIFIER,
  TEMPLATE_ITEM_DUE_OFFSET_DAYS_FIELD_UNIVERSAL_IDENTIFIER,
  TEMPLATE_ITEM_KEY_FIELD_UNIVERSAL_IDENTIFIER,
  TEMPLATE_ITEM_KIND_FIELD_UNIVERSAL_IDENTIFIER,
  TEMPLATE_ITEM_SORT_ORDER_FIELD_UNIVERSAL_IDENTIFIER,
  TEMPLATE_ITEM_TEMPLATE_FIELD_UNIVERSAL_IDENTIFIER,
  TEMPLATE_ITEM_TITLE_FIELD_UNIVERSAL_IDENTIFIER,
  TEMPLATE_ITEM_UNIVERSAL_IDENTIFIER
} from 'src/constants/template-item';
import { defineView } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: '3d2779b2-135c-4030-831a-88fb2204912d',
  name: 'Voci dei modelli',
  objectUniversalIdentifier: TEMPLATE_ITEM_UNIVERSAL_IDENTIFIER,
  type: 'TABLE',
  icon: 'IconListDetails',
  position: 0,
  fields: [
    {
      universalIdentifier: '9d43798c-98aa-4388-8db7-4716acb57704',
      fieldMetadataUniversalIdentifier: TEMPLATE_ITEM_TITLE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 240
    },
    {
      universalIdentifier: 'd7a26655-5e2d-4004-a0cf-b3891383ba96',
      fieldMetadataUniversalIdentifier: TEMPLATE_ITEM_TEMPLATE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '45812be6-4a30-4d6b-9362-7c9773610b63',
      fieldMetadataUniversalIdentifier: TEMPLATE_ITEM_SORT_ORDER_FIELD_UNIVERSAL_IDENTIFIER,
      position: 2,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '2a3df715-ff62-4ebb-8211-c6bd2079c3df',
      fieldMetadataUniversalIdentifier: TEMPLATE_ITEM_KIND_FIELD_UNIVERSAL_IDENTIFIER,
      position: 3,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '13175c87-c51d-4f17-b310-eaa8e8e899bc',
      fieldMetadataUniversalIdentifier: TEMPLATE_ITEM_KEY_FIELD_UNIVERSAL_IDENTIFIER,
      position: 4,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '544375a3-2452-435b-b09d-6bbb0d4872c2',
      fieldMetadataUniversalIdentifier: TEMPLATE_ITEM_DUE_OFFSET_DAYS_FIELD_UNIVERSAL_IDENTIFIER,
      position: 5,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'fda96033-6bb3-44ce-82b5-72bcf2a9ffb9',
      fieldMetadataUniversalIdentifier: TEMPLATE_ITEM_DEPENDS_ON_KEY_FIELD_UNIVERSAL_IDENTIFIER,
      position: 6,
      isVisible: true,
      size: 160
    }
  ]
});
