import { expect, test } from 'vite-plus/test';

import { groupConversations } from './conversation';
import type { Email } from './conversation';

const email = (id: string, threadId: string | null, receivedAt: string | null): Email => ({
  id,
  threadId,
  subject: `Oggetto ${id}`,
  receivedAt
});

test('shows each conversation once, the most recent first', () => {
  const answer = email('2', 'menu', '2027-05-03T10:00:00Z');

  const conversations = groupConversations([
    email('1', 'menu', '2027-05-01T10:00:00Z'),
    email('3', 'fiori', '2027-05-02T10:00:00Z'),
    answer,
    // Found again through a second person of the event.
    answer
  ]);

  expect(conversations).toEqual([
    {
      threadId: 'menu',
      subject: 'Oggetto 2',
      lastReceivedAt: '2027-05-03T10:00:00Z',
      emails: 2
    },
    {
      threadId: 'fiori',
      subject: 'Oggetto 3',
      lastReceivedAt: '2027-05-02T10:00:00Z',
      emails: 1
    }
  ]);
});

test('puts an email without a date last and leaves out one without a conversation', () => {
  const conversations = groupConversations([
    email('1', 'bozza', null),
    email('2', null, '2027-05-02T10:00:00Z'),
    email('3', 'fiori', '2027-05-02T10:00:00Z')
  ]);

  expect(conversations.map(({ threadId }) => threadId)).toEqual(['fiori', 'bozza']);
});

test('does not show as a subject the text Twenty puts in place of a private one', () => {
  const email = { id: '1', threadId: 'a', receivedAt: null };

  expect(
    groupConversations([{ ...email, subject: 'FIELD_RESTRICTED_ADDITIONAL_PERMISSIONS_REQUIRED' }])
  ).toMatchObject([{ threadId: 'a', subject: null }]);
});
