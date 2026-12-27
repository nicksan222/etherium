import { EVENT_EMAILS_COMPONENT_UNIVERSAL_IDENTIFIER } from 'src/constants/event-emails';
import { defineFrontComponent } from 'twenty-sdk/define';

import { ConversationList } from './shared/conversation-list';
import { readEventConversations } from './shared/event-conversations';

const EventEmails = () => (
  <ConversationList
    load={readEventConversations}
    empty="Nessuna email con le persone o le trattative di questo evento."
  />
);

export default defineFrontComponent({
  universalIdentifier: EVENT_EMAILS_COMPONENT_UNIVERSAL_IDENTIFIER,
  name: 'event-emails',
  component: EventEmails
});
