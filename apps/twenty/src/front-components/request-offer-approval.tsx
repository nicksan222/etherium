import { REQUEST_OFFER_APPROVAL_COMPONENT_UNIVERSAL_IDENTIFIER } from 'src/constants/request-offer-approval';
import { defineFrontComponent } from 'twenty-sdk/define';

import { RecordCommand } from './shared/record-command';

const RequestOfferApproval = () => (
  <RecordCommand path="request-offer-approval" success="Approvazione richiesta." />
);

export default defineFrontComponent({
  universalIdentifier: REQUEST_OFFER_APPROVAL_COMPONENT_UNIVERSAL_IDENTIFIER,
  name: 'request-offer-approval',
  isHeadless: true,
  component: RequestOfferApproval
});
