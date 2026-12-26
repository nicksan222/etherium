import { APPROVE_COMPONENT_UNIVERSAL_IDENTIFIER } from 'src/constants/approval';
import { defineFrontComponent } from 'twenty-sdk/define';

import { RecordCommand } from './shared/record-command';

const Approve = () => <RecordCommand path="approve" success="Approvazione registrata." />;

export default defineFrontComponent({
  universalIdentifier: APPROVE_COMPONENT_UNIVERSAL_IDENTIFIER,
  name: 'approve',
  isHeadless: true,
  component: Approve
});
