import { TEMPLATE_ITEMS_VIEW_UNIVERSAL_IDENTIFIER } from 'src/constants/event-template';
import {
  TEMPLATE_ITEM_BUDGET_BASIS_FIELD_UNIVERSAL_IDENTIFIER,
  TEMPLATE_ITEM_BUDGET_DIRECTION_FIELD_UNIVERSAL_IDENTIFIER,
  TEMPLATE_ITEM_DEPENDS_ON_KEY_FIELD_UNIVERSAL_IDENTIFIER,
  TEMPLATE_ITEM_DUE_OFFSET_DAYS_FIELD_UNIVERSAL_IDENTIFIER,
  TEMPLATE_ITEM_KEY_FIELD_UNIVERSAL_IDENTIFIER,
  TEMPLATE_ITEM_KIND_FIELD_UNIVERSAL_IDENTIFIER,
  TEMPLATE_ITEM_PLANNED_AMOUNT_FIELD_UNIVERSAL_IDENTIFIER,
  TEMPLATE_ITEM_SORT_ORDER_FIELD_UNIVERSAL_IDENTIFIER,
  TEMPLATE_ITEM_TEMPLATE_FIELD_UNIVERSAL_IDENTIFIER,
  TEMPLATE_ITEM_TITLE_FIELD_UNIVERSAL_IDENTIFIER,
  TEMPLATE_ITEM_UNIVERSAL_IDENTIFIER
} from 'src/constants/template-item';
import { defineView } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: TEMPLATE_ITEMS_VIEW_UNIVERSAL_IDENTIFIER,
  name: 'Voci',
  objectUniversalIdentifier: TEMPLATE_ITEM_UNIVERSAL_IDENTIFIER,
  type: 'TABLE_WIDGET',
  icon: 'IconListDetails',
  position: 0,
  fields: [
    {
      universalIdentifier: 'fa8dd9fd-275f-44fb-af99-c4756a636a89',
      fieldMetadataUniversalIdentifier: TEMPLATE_ITEM_TITLE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 220
    },
    {
      universalIdentifier: 'b05b6f5c-2cff-49c2-a41c-25736b343a01',
      fieldMetadataUniversalIdentifier: TEMPLATE_ITEM_KIND_FIELD_UNIVERSAL_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: 'd89bc7ab-af91-48e5-938c-af9d4fa5369e',
      fieldMetadataUniversalIdentifier: TEMPLATE_ITEM_DUE_OFFSET_DAYS_FIELD_UNIVERSAL_IDENTIFIER,
      position: 2,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: 'f3a3f1c7-33e8-4429-bb25-7e874c4d1911',
      fieldMetadataUniversalIdentifier: TEMPLATE_ITEM_KEY_FIELD_UNIVERSAL_IDENTIFIER,
      position: 3,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: '4c49904e-0548-4a80-8909-681b8bd46c8c',
      fieldMetadataUniversalIdentifier: TEMPLATE_ITEM_DEPENDS_ON_KEY_FIELD_UNIVERSAL_IDENTIFIER,
      position: 4,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: 'de275fd4-fed8-49cd-9798-b4d034cd5562',
      fieldMetadataUniversalIdentifier: TEMPLATE_ITEM_BUDGET_DIRECTION_FIELD_UNIVERSAL_IDENTIFIER,
      position: 5,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: '32e2746c-1db3-403b-af7f-21639ebb823b',
      fieldMetadataUniversalIdentifier: TEMPLATE_ITEM_BUDGET_BASIS_FIELD_UNIVERSAL_IDENTIFIER,
      position: 6,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: '64c5ca55-0094-4073-a721-2a85ac6ead17',
      fieldMetadataUniversalIdentifier: TEMPLATE_ITEM_PLANNED_AMOUNT_FIELD_UNIVERSAL_IDENTIFIER,
      position: 7,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: 'a800e1d0-06ea-4dfd-9108-3f2d08f00c5d',
      fieldMetadataUniversalIdentifier: TEMPLATE_ITEM_SORT_ORDER_FIELD_UNIVERSAL_IDENTIFIER,
      position: 8,
      isVisible: true,
      size: 150
    }
  ],
  filters: [
    {
      universalIdentifier: 'b6d4d38a-3b27-4179-8c56-0aaf51832515',
      fieldMetadataUniversalIdentifier: TEMPLATE_ITEM_TEMPLATE_FIELD_UNIVERSAL_IDENTIFIER,
      operand: 'IS',
      value: { selectedRecordIds: [], isCurrentRecordSelected: true }
    }
  ],
  sorts: [
    {
      universalIdentifier: 'faae84ef-1981-42cb-84de-d22dcf2547c2',
      fieldMetadataUniversalIdentifier: TEMPLATE_ITEM_SORT_ORDER_FIELD_UNIVERSAL_IDENTIFIER,
      direction: 'ASC'
    }
  ]
});
