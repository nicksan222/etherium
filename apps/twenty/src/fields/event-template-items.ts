import {
  EVENT_TEMPLATE_ITEMS_FIELD_UNIVERSAL_IDENTIFIER,
  EVENT_TEMPLATE_UNIVERSAL_IDENTIFIER
} from 'src/constants/event-template';
import {
  TEMPLATE_ITEM_TEMPLATE_FIELD_UNIVERSAL_IDENTIFIER,
  TEMPLATE_ITEM_UNIVERSAL_IDENTIFIER
} from 'src/constants/template-item';
import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  objectUniversalIdentifier: EVENT_TEMPLATE_UNIVERSAL_IDENTIFIER,
  universalIdentifier: EVENT_TEMPLATE_ITEMS_FIELD_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'items',
  label: 'Voci',
  icon: 'IconListDetails',
  relationTargetObjectMetadataUniversalIdentifier: TEMPLATE_ITEM_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier: TEMPLATE_ITEM_TEMPLATE_FIELD_UNIVERSAL_IDENTIFIER,
  universalSettings: { relationType: RelationType.ONE_TO_MANY }
});
