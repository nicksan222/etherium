import {
  BUDGET_LINE_BASIS_FIELD_UNIVERSAL_IDENTIFIER,
  BUDGET_LINE_CHOSEN_AMOUNT_FIELD_UNIVERSAL_IDENTIFIER,
  BUDGET_LINE_DIRECTION_FIELD_UNIVERSAL_IDENTIFIER,
  BUDGET_LINE_EVENT_PROJECT_FIELD_UNIVERSAL_IDENTIFIER,
  BUDGET_LINE_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
  BUDGET_LINE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  BUDGET_LINE_PLANNED_AMOUNT_FIELD_UNIVERSAL_IDENTIFIER,
  BUDGET_LINE_SOURCE_FIELD_UNIVERSAL_IDENTIFIER,
  BUDGET_LINE_UNIVERSAL_IDENTIFIER
} from 'src/constants/budget-line';
import { defineView } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: BUDGET_LINE_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
  name: 'Voce di budget: campi',
  objectUniversalIdentifier: BUDGET_LINE_UNIVERSAL_IDENTIFIER,
  type: 'FIELDS_WIDGET',
  icon: 'IconListDetails',
  position: 0,
  fields: [
    {
      universalIdentifier: '19acbe45-61ca-4257-97f7-aaab2bc40eca',
      fieldMetadataUniversalIdentifier: BUDGET_LINE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 240
    },
    {
      universalIdentifier: 'b9e77de9-389f-4fb6-8bb8-0a0e4956c6d7',
      fieldMetadataUniversalIdentifier: BUDGET_LINE_EVENT_PROJECT_FIELD_UNIVERSAL_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'e82c3612-9653-47e8-8e64-fee5a879cc1d',
      fieldMetadataUniversalIdentifier: BUDGET_LINE_DIRECTION_FIELD_UNIVERSAL_IDENTIFIER,
      position: 2,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '29a969f5-c476-4c3a-bc4b-87b3ca0f0d42',
      fieldMetadataUniversalIdentifier: BUDGET_LINE_BASIS_FIELD_UNIVERSAL_IDENTIFIER,
      position: 3,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'eb4d32d4-4f09-4165-806a-ccda967f2554',
      fieldMetadataUniversalIdentifier: BUDGET_LINE_PLANNED_AMOUNT_FIELD_UNIVERSAL_IDENTIFIER,
      position: 4,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'fef71eeb-7781-4e64-b85f-6d6550cbabf6',
      fieldMetadataUniversalIdentifier: BUDGET_LINE_CHOSEN_AMOUNT_FIELD_UNIVERSAL_IDENTIFIER,
      position: 5,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '41eb3319-16d2-4252-9ff8-2f219aaf9500',
      fieldMetadataUniversalIdentifier: BUDGET_LINE_SOURCE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 6,
      isVisible: true,
      size: 160
    }
  ]
});
