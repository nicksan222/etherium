import { restServer } from 'src/__tests__/fakes/rest-server';
import { afterEach, beforeEach, expect, test, vi } from 'vite-plus/test';

import { readSupplierConversations, readVenueConversations } from './contact-conversations';

const email = (thread: string) => ({
  id: thread,
  messageThreadId: thread,
  subject: thread,
  receivedAt: null
});

beforeEach(() => {
  vi.stubEnv('TWENTY_API_URL', 'http://localhost');
  vi.stubEnv('TWENTY_APP_ACCESS_TOKEN', 'token');
  vi.stubGlobal(
    'fetch',
    restServer({
      venues: [
        { id: 'villa', managerCompanyId: 'company', managerPersonId: null },
        { id: 'home', managerCompanyId: null, managerPersonId: 'owner' },
        { id: 'unknown', managerCompanyId: null, managerPersonId: null }
      ],
      suppliers: [{ id: 'kitchen', companyId: 'company', personId: 'owner' }],
      people: [{ id: 'colleague', companyId: 'company' }],
      messageThreadTargets: [
        { targetCompanyId: 'company', messageThreadId: 'office' },
        { targetPersonId: 'colleague', messageThreadId: 'answer' },
        { targetPersonId: 'owner', messageThreadId: 'private' },
        { targetPersonId: 'stranger', messageThreadId: 'other' }
      ],
      messages: ['office', 'answer', 'private', 'other'].map(email)
    })
  );
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

const threads = (conversations: { threadId: string }[]) =>
  conversations.map(({ threadId }) => threadId).toSorted();

test('shows the emails with the company of a venue and whoever works there', async () => {
  expect(threads(await readVenueConversations('villa'))).toEqual(['answer', 'office']);
});

test('shows the emails with the private owner of a venue', async () => {
  expect(threads(await readVenueConversations('home'))).toEqual(['private']);
});

test('shows nothing for a venue without contacts or that is gone', async () => {
  expect(await readVenueConversations('unknown')).toEqual([]);
  expect(await readVenueConversations('deleted')).toEqual([]);
});

test('shows the emails with the company and the person of a supplier', async () => {
  expect(threads(await readSupplierConversations('kitchen'))).toEqual([
    'answer',
    'office',
    'private'
  ]);
});
