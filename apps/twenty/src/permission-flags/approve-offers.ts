import { APPROVE_OFFERS_UNIVERSAL_IDENTIFIER } from 'src/constants/approval';
import { approveOffersFlag } from 'src/domain/approval';
import { definePermissionFlag } from 'twenty-sdk/define';

export default definePermissionFlag({
  universalIdentifier: APPROVE_OFFERS_UNIVERSAL_IDENTIFIER,
  key: approveOffersFlag,
  label: 'Approva offerte',
  description: 'Approva il contenuto esatto di un’offerta prima dell’invio',
  icon: 'IconCheck'
});
