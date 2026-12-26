import {
  SENT_OFFER_RECORDED_BY_MEMBER_ID_FIELD_UNIVERSAL_IDENTIFIER,
  SENT_OFFER_UNIVERSAL_IDENTIFIER
} from 'src/constants/sent-offer';
import { defineField, FieldType } from 'twenty-sdk/define';

export default defineField({
  objectUniversalIdentifier: SENT_OFFER_UNIVERSAL_IDENTIFIER,
  universalIdentifier: SENT_OFFER_RECORDED_BY_MEMBER_ID_FIELD_UNIVERSAL_IDENTIFIER,
  type: FieldType.TEXT,
  name: 'recordedByMemberId',
  label: 'Id di chi ha registrato',
  icon: 'IconUser'
});
