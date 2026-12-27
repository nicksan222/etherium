import type { Conversation } from 'src/domain/conversation';

import { Panel } from './panel';
import { color, listStyle, rowStyle } from './theme';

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

type ConversationListProps = {
  /** Declared outside the component, so it stays the same between two renders. */
  load: (recordId: string) => Promise<Conversation[]>;
  /** What to say when there is no email. */
  empty: string;
};

export const ConversationList = ({ load, empty }: ConversationListProps) => (
  <Panel load={load}>
    {(conversations) =>
      conversations.length === 0 ? (
        <p>{empty}</p>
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
