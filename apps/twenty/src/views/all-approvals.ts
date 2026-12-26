import {
  APPROVAL_AMOUNT_FIELD_UNIVERSAL_IDENTIFIER,
  APPROVAL_APPROVED_AT_FIELD_UNIVERSAL_IDENTIFIER,
  APPROVAL_EXPIRES_AT_FIELD_UNIVERSAL_IDENTIFIER,
  APPROVAL_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  APPROVAL_RECIPIENT_FIELD_UNIVERSAL_IDENTIFIER,
  APPROVAL_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
  APPROVAL_UNIVERSAL_IDENTIFIER
} from 'src/constants/approval';
import { defineView } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: '6cea54f8-8413-43ee-b139-7f375052b573',
  name: 'Approvazioni',
  objectUniversalIdentifier: APPROVAL_UNIVERSAL_IDENTIFIER,
  type: 'TABLE',
  icon: 'IconChecklist',
  position: 0,
  fields: [
    {
      universalIdentifier: '4b3e02c0-e5d9-4259-80cc-c4c5a72b97ba',
      fieldMetadataUniversalIdentifier: APPROVAL_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 240
    },
    {
      universalIdentifier: 'b2a54078-4afe-4b63-8ba4-96cbce8e409e',
      fieldMetadataUniversalIdentifier: APPROVAL_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '38d74c29-7f76-468f-842d-1a3eba9a0e48',
      fieldMetadataUniversalIdentifier: APPROVAL_AMOUNT_FIELD_UNIVERSAL_IDENTIFIER,
      position: 2,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '2d2318da-6d97-416b-8c75-53241f667bd2',
      fieldMetadataUniversalIdentifier: APPROVAL_RECIPIENT_FIELD_UNIVERSAL_IDENTIFIER,
      position: 3,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '5d5150f8-acc5-4221-8179-b49917a1f4c5',
      fieldMetadataUniversalIdentifier: APPROVAL_EXPIRES_AT_FIELD_UNIVERSAL_IDENTIFIER,
      position: 4,
      isVisible: true,
      size: 160
    },
    {
      universalIdentifier: '40ed9bea-668a-454c-aa2b-0b4162f06f4a',
      fieldMetadataUniversalIdentifier: APPROVAL_APPROVED_AT_FIELD_UNIVERSAL_IDENTIFIER,
      position: 5,
      isVisible: true,
      size: 160
    }
  ]
});
