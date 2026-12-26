import { beforeEach, expect, test } from 'vite-plus/test';

import { inMemoryActionLog } from '../__tests__/fakes/in-memory-action-log';
import type { MessageRepository } from '../repositories/message';
import { createOpportunityFromMessage } from './create-opportunity-from-message';

type Message = NonNullable<Awaited<ReturnType<MessageRepository['find']>>>;

type Opportunity = { sourceKey: string; name: string; pointOfContactId: string };

const sender = { email: 'Giulia@example.com', name: 'Giulia Rossi', person: null };

function inbox(message?: Message) {
  const created: Opportunity[] = [];

  return {
    created,
    actionLog: inMemoryActionLog(),
    messages: { find: async () => message },
    people: {
      findByEmail: async (email: string) =>
        email === 'nota@example.com' ? { id: 'person-1', companyId: 'company-1' } : undefined,
      create: async () => 'person-new'
    },
    opportunities: {
      find: async () => undefined,
      linkEvent: async () => undefined,
      createFromEmail: async (opportunity: Opportunity) => ({
        id: `opportunity-${created.push(opportunity)}`,
        created: true
      })
    }
  };
}

let mail = inbox();

beforeEach(() => {
  mail = inbox({ subject: 'Matrimonio a giugno', sender });
});

const convert = (repositories = mail) =>
  createOpportunityFromMessage(
    { messageId: 'message-1', actor: { kind: 'MEMBER', memberId: 'member-1' } },
    repositories
  );

test('opens a request for a new person', async () => {
  expect(await convert()).toEqual({ opportunityId: 'opportunity-1' });
  expect(mail.created).toEqual([
    {
      sourceKey: 'message:message-1:opportunity',
      name: 'Matrimonio a giugno',
      pointOfContactId: 'person-new',
      companyId: null
    }
  ]);
});

test.each([
  [
    'the person Twenty linked',
    { ...sender, person: { id: 'person-2', companyId: null } },
    'person-2'
  ],
  ['the person with that address', { ...sender, email: 'nota@example.com' }, 'person-1']
])('uses %s instead of creating another', async (_case, known, pointOfContactId) => {
  mail = inbox({ subject: '', sender: known });
  await convert();

  expect(mail.created).toMatchObject([{ pointOfContactId, name: 'Richiesta via email' }]);
});

test('a double click opens one request', async () => {
  const results = await Promise.allSettled([convert(), convert()]);

  expect(results.map(({ status }) => status)).toEqual(['fulfilled', 'rejected']);
  expect(mail.created).toHaveLength(1);
});

test('refuses an email the person cannot see, or without a sender', async () => {
  await expect(convert(inbox())).rejects.toMatchObject({ code: 'MESSAGE_NOT_FOUND' });
  await expect(convert(inbox({ subject: '', sender: null }))).rejects.toMatchObject({
    code: 'SENDER_MISSING'
  });
});
