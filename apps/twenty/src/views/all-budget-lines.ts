import {
  BUDGET_LINE_BASIS_FIELD_UNIVERSAL_IDENTIFIER,
  BUDGET_LINE_CHOSEN_AMOUNT_FIELD_UNIVERSAL_IDENTIFIER,
  BUDGET_LINE_DIRECTION_FIELD_UNIVERSAL_IDENTIFIER,
  BUDGET_LINE_EVENT_PROJECT_FIELD_UNIVERSAL_IDENTIFIER,
  BUDGET_LINE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  BUDGET_LINE_PLANNED_AMOUNT_FIELD_UNIVERSAL_IDENTIFIER,
  BUDGET_LINE_SOURCE_FIELD_UNIVERSAL_IDENTIFIER,
  BUDGET_LINE_UNIVERSAL_IDENTIFIER
} from 'src/constants/budget-line';
import { defineView } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: 'c89946df-bbfd-4759-8a7f-26375147c9b8',
  name: 'Voci di budget',
  objectUniversalIdentifier: BUDGET_LINE_UNIVERSAL_IDENTIFIER,
  type: 'TABLE',
  icon: 'IconListDetails',
  position: 0,
  fields: [
    {
      universalIdentifier: '3b779de8-96b1-4e03-8c6e-9fc55b129ce1',
      fieldMetadataUniversalIdentifier: BUDGET_LINE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 240
    },
    {
      universalIdentifier: '90289ef3-3a2d-4dce-994d-04853c8b2fdc',
      fieldMetadataUniversalIdentifier: BUDGET_LINE_EVENT_PROJECT_FIELD_UNIVERSAL_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '872e244c-2552-4cd2-bf78-1cbb413dc609',
      fieldMetadataUniversalIdentifier: BUDGET_LINE_DIRECTION_FIELD_UNIVERSAL_IDENTIFIER,
      position: 2,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '7b415a91-4590-496c-b882-0cd188ddd00b',
      fieldMetadataUniversalIdentifier: BUDGET_LINE_BASIS_FIELD_UNIVERSAL_IDENTIFIER,
      position: 3,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '37934dc4-0f78-48cc-a471-c258fc21db01',
      fieldMetadataUniversalIdentifier: BUDGET_LINE_PLANNED_AMOUNT_FIELD_UNIVERSAL_IDENTIFIER,
      position: 4,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '7db3c278-70b9-4468-ba72-cb443fff1b55',
      fieldMetadataUniversalIdentifier: BUDGET_LINE_CHOSEN_AMOUNT_FIELD_UNIVERSAL_IDENTIFIER,
      position: 5,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: 'b777c29b-0dc0-4bc7-b9e2-01b0d76fdd5b',
      fieldMetadataUniversalIdentifier: BUDGET_LINE_SOURCE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 6,
      isVisible: true,
      size: 160
    }
  ]
});
