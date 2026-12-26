import { CREATE_OPPORTUNITY_FROM_EMAIL_COMPONENT_UNIVERSAL_IDENTIFIER } from 'src/constants/create-opportunity-from-email';
import { defineFrontComponent } from 'twenty-sdk/define';

import { RecordCommand } from './shared/record-command';

const CreateOpportunityFromEmail = () => (
  <RecordCommand path="create-opportunity-from-email" success="Trattativa creata." />
);

export default defineFrontComponent({
  universalIdentifier: CREATE_OPPORTUNITY_FROM_EMAIL_COMPONENT_UNIVERSAL_IDENTIFIER,
  name: 'create-opportunity-from-email',
  isHeadless: true,
  component: CreateOpportunityFromEmail
});
