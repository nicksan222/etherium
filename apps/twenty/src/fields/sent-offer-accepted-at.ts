import {
  SENT_OFFER_ACCEPTED_AT_FIELD_UNIVERSAL_IDENTIFIER,
  SENT_OFFER_UNIVERSAL_IDENTIFIER
} from 'src/constants/sent-offer';
import { defineField, FieldType } from 'twenty-sdk/define';

export default defineField({
  objectUniversalIdentifier: SENT_OFFER_UNIVERSAL_IDENTIFIER,
  universalIdentifier: SENT_OFFER_ACCEPTED_AT_FIELD_UNIVERSAL_IDENTIFIER,
  type: FieldType.DATE_TIME,
  name: 'acceptedAt',
  label: 'Accettata il',
  icon: 'IconCheck'
});
