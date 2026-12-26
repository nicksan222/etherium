import {
  BUDGET_LINE_BASIS_FIELD_UNIVERSAL_IDENTIFIER,
  BUDGET_LINE_CHOSEN_AMOUNT_FIELD_UNIVERSAL_IDENTIFIER,
  BUDGET_LINE_DIRECTION_FIELD_UNIVERSAL_IDENTIFIER,
  BUDGET_LINE_EVENT_PROJECT_FIELD_UNIVERSAL_IDENTIFIER,
  BUDGET_LINE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  BUDGET_LINE_PLANNED_AMOUNT_FIELD_UNIVERSAL_IDENTIFIER,
  BUDGET_LINE_UNIVERSAL_IDENTIFIER
} from 'src/constants/budget-line';
import { EVENT_BUDGET_LINES_VIEW_UNIVERSAL_IDENTIFIER } from 'src/constants/event-project';
import { defineView } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: EVENT_BUDGET_LINES_VIEW_UNIVERSAL_IDENTIFIER,
  name: 'Voci di budget',
  objectUniversalIdentifier: BUDGET_LINE_UNIVERSAL_IDENTIFIER,
  type: 'TABLE_WIDGET',
  icon: 'IconListDetails',
  position: 0,
  fields: [
    {
      universalIdentifier: '074a0e8b-ef8d-4340-b194-ec4102fe5025',
      fieldMetadataUniversalIdentifier: BUDGET_LINE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 220
    },
    {
      universalIdentifier: '571d7281-9c13-46ff-aef5-f54ae13cea32',
      fieldMetadataUniversalIdentifier: BUDGET_LINE_DIRECTION_FIELD_UNIVERSAL_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: 'db6bfa83-217d-44d2-bcc2-cf19b48ef3b0',
      fieldMetadataUniversalIdentifier: BUDGET_LINE_BASIS_FIELD_UNIVERSAL_IDENTIFIER,
      position: 2,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: 'd89471fd-45ff-41db-8615-8ff4ae543d5d',
      fieldMetadataUniversalIdentifier: BUDGET_LINE_PLANNED_AMOUNT_FIELD_UNIVERSAL_IDENTIFIER,
      position: 3,
      isVisible: true,
      size: 150
    },
    {
      universalIdentifier: 'baf18c33-009a-43b1-b3a1-f2930fe9e1cf',
      fieldMetadataUniversalIdentifier: BUDGET_LINE_CHOSEN_AMOUNT_FIELD_UNIVERSAL_IDENTIFIER,
      position: 4,
      isVisible: true,
      size: 150
    }
  ],
  filters: [
    {
      universalIdentifier: '1e6de334-08f2-4a50-a099-733636fac674',
      fieldMetadataUniversalIdentifier: BUDGET_LINE_EVENT_PROJECT_FIELD_UNIVERSAL_IDENTIFIER,
      operand: 'IS',
      value: { selectedRecordIds: [], isCurrentRecordSelected: true }
    }
  ],
  sorts: [
    {
      universalIdentifier: 'fd86cd17-f49b-4d9c-848f-8c7d21ed85f7',
      fieldMetadataUniversalIdentifier: BUDGET_LINE_DIRECTION_FIELD_UNIVERSAL_IDENTIFIER,
      direction: 'ASC'
    }
  ]
});
