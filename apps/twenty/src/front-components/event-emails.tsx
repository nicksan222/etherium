import { EVENT_EMAILS_COMPONENT_UNIVERSAL_IDENTIFIER } from 'src/constants/event-emails';
import type { Conversation } from 'src/domain/conversation';
import { defineFrontComponent } from 'twenty-sdk/define';

import { readEventConversations } from './shared/event-conversations';
import { Panel } from './shared/panel';
import { color, listStyle, rowStyle } from './shared/theme';

const day = new Intl.DateTimeFormat('it-IT', { dateStyle: 'medium', timeZone: 'Europe/Rome' });

/** Without a subject because there is none, or because the mailbox does not share it. */
const nameOf = (subject: string | null) =>
  subject === null ? 'Oggetto non condiviso' : subject || 'Senza oggetto';

const Row = ({ subject, lastReceivedAt, emails }: Conversation) => (
  <li style={rowStyle}>
    <span>
      {nameOf(subject)}
      {emails > 1 && ` (${emails})`}
    </span>
    <span style={{ color: color.muted }}>
      {lastReceivedAt && day.format(new Date(lastReceivedAt))}
    </span>
  </li>
);

const EventEmails = () => (
  <Panel load={readEventConversations}>
    {(conversations) =>
      conversations.length === 0 ? (
        <p>Nessuna email con le persone o le trattative di questo evento.</p>
      ) : (
        <ul style={listStyle}>
          {conversations.map((conversation) => (
            <Row key={conversation.threadId} {...conversation} />
          ))}
        </ul>
      )
    }
  </Panel>
);

export default defineFrontComponent({
  universalIdentifier: EVENT_EMAILS_COMPONENT_UNIVERSAL_IDENTIFIER,
  name: 'event-emails',
  component: EventEmails
});
