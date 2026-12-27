import { restServer } from 'src/__tests__/fakes/rest-server';
import { afterEach, expect, test, vi } from 'vite-plus/test';

import { readEventConversations } from './event-conversations';

const message = (id: string, thread: string, receivedAt: string) => ({
  id,
  messageThreadId: thread,
  subject: thread,
  receivedAt
});

/** What the server holds: the client and the sponsor of one event, and a stranger. */
const records = {
  opportunities: [
    { id: 'client', eventProjectId: 'event-1', pointOfContactId: 'giulia' },
    { id: 'sponsor', eventProjectId: 'event-1', pointOfContactId: 'marta' },
    { id: 'other', eventProjectId: 'event-2', pointOfContactId: 'stranger' }
  ],
  eventRoles: [
    { eventProjectId: 'event-1', personId: 'florist' },
    { eventProjectId: 'event-1', personId: null }
  ],
  messageThreadTargets: [
    { targetOpportunityId: 'client', messageThreadId: 'wedding' },
    { targetPersonId: 'giulia', messageThreadId: 'wedding' },
    { targetPersonId: 'marta', messageThreadId: 'sponsorship' },
    { targetPersonId: 'marta', messageThreadId: 'wedding' },
    { targetPersonId: 'florist', messageThreadId: 'flowers' },
    { targetPersonId: 'stranger', messageThreadId: 'private' }
  ],
  messages: [
    message('1', 'wedding', '2027-01-01T09:00:00Z'),
    message('2', 'sponsorship', '2027-01-03T09:00:00Z'),
    message('3', 'wedding', '2027-01-02T09:00:00Z'),
    message('4', 'flowers', '2026-12-01T09:00:00Z'),
    message('5', 'private', '2027-01-04T09:00:00Z')
  ]
};

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

test('shows the emails with every opportunity and person once, the newest first', async () => {
  vi.stubEnv('TWENTY_API_URL', 'http://localhost');
  vi.stubEnv('TWENTY_APP_ACCESS_TOKEN', 'token');
  vi.stubGlobal('fetch', restServer(records));

  expect(await readEventConversations('event-1')).toMatchObject([
    { threadId: 'sponsorship', emails: 1 },
    { threadId: 'wedding', emails: 2, lastReceivedAt: '2027-01-02T09:00:00Z' },
    { threadId: 'flowers', emails: 1 }
  ]);
});
