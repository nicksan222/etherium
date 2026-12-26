import {
  OFFER_SENT_OFFERS_FIELD_UNIVERSAL_IDENTIFIER,
  OFFER_UNIVERSAL_IDENTIFIER
} from 'src/constants/offer';
import {
  SENT_OFFER_OFFER_FIELD_UNIVERSAL_IDENTIFIER,
  SENT_OFFER_UNIVERSAL_IDENTIFIER
} from 'src/constants/sent-offer';
import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  objectUniversalIdentifier: OFFER_UNIVERSAL_IDENTIFIER,
  universalIdentifier: OFFER_SENT_OFFERS_FIELD_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'sentOffers',
  label: 'Copie inviate',
  icon: 'IconMailForward',
  relationTargetObjectMetadataUniversalIdentifier: SENT_OFFER_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier: SENT_OFFER_OFFER_FIELD_UNIVERSAL_IDENTIFIER,
  universalSettings: { relationType: RelationType.ONE_TO_MANY }
});
