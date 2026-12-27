import { SUPPLIER_EMAILS_COMPONENT_UNIVERSAL_IDENTIFIER } from 'src/constants/supplier';
import { defineFrontComponent } from 'twenty-sdk/define';

import { readSupplierConversations } from './shared/contact-conversations';
import { ConversationList } from './shared/conversation-list';

const SupplierEmails = () => (
  <ConversationList load={readSupplierConversations} empty="Nessuna email con questo fornitore." />
);

export default defineFrontComponent({
  universalIdentifier: SUPPLIER_EMAILS_COMPONENT_UNIVERSAL_IDENTIFIER,
  name: 'supplier-emails',
  component: SupplierEmails
});
