import { VENUE_EMAILS_COMPONENT_UNIVERSAL_IDENTIFIER } from 'src/constants/venue';
import { defineFrontComponent } from 'twenty-sdk/define';

import { readVenueConversations } from './shared/contact-conversations';
import { ConversationList } from './shared/conversation-list';

const VenueEmails = () => (
  <ConversationList
    load={readVenueConversations}
    empty="Nessuna email con chi gestisce questa sede."
  />
);

export default defineFrontComponent({
  universalIdentifier: VENUE_EMAILS_COMPONENT_UNIVERSAL_IDENTIFIER,
  name: 'venue-emails',
  component: VenueEmails
});
