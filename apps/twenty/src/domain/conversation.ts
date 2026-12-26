export type Email = {
  id: string;
  threadId: string | null;
  subject: string;
  receivedAt: string | null;
};

export type Conversation = {
  threadId: string;
  /** `null` when the owner of the mailbox does not share it. */
  subject: string | null;
  lastReceivedAt: string | null;
  emails: number;
};

/** One entry for each conversation, however many people of the event are in it, newest first. */
export function groupConversations(emails: Email[]): Conversation[] {
  const unique = new Map(emails.map((email) => [email.id, email])).values();
  const newestFirst = [...unique].toSorted((a, b) => time(b) - time(a));
  const conversations = new Map<string, Conversation>();

  for (const { threadId, subject, receivedAt } of newestFirst) {
    if (!threadId) continue;

    const known = conversations.get(threadId);

    if (known) known.emails += 1;
    else
      conversations.set(threadId, {
        threadId,
        subject: sharedText(subject),
        lastReceivedAt: receivedAt,
        emails: 1
      });
  }

  return [...conversations.values()];
}

/** Twenty puts this text in place of what a mailbox shares only in part. */
export function sharedText(text: string): string | null {
  return text === 'FIELD_RESTRICTED_ADDITIONAL_PERMISSIONS_REQUIRED' ? null : text;
}

function time({ receivedAt }: Email): number {
  return receivedAt ? Date.parse(receivedAt) : 0;
}
