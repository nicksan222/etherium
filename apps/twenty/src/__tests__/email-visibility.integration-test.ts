import { afterAll, beforeAll, expect, test, vi } from 'vite-plus/test';

import { callRoute, graphql, signIn } from './people';
import { testServer } from './server';

/** A mailbox of the seeded workspace, which belongs to its administrator. */
const mailbox = '20202020-9b80-4c2c-a597-383db48de1d6';

let owner: string;

let colleague: string;

let messageId: string;

const share = (visibility: 'METADATA' | 'NONE' | 'SHARE_EVERYTHING') =>
  graphql(
    '/metadata',
    `
      mutation ($input: UpdateMessageChannelInput!) {
        updateMessageChannel(input: $input) {
          id
        }
      }
    `,
    { input: { id: mailbox, update: { visibility } } },
    owner
  );

/** The request of the panel on the event page, with the session of the person who opens it. */
async function readSubject(token: string): Promise<string | undefined> {
  const response = await fetch(
    `${testServer.apiUrl}/rest/messages?filter=id[eq]:"${messageId}"&depth=0`,
    { headers: { authorization: `Bearer ${token}` } }
  );
  const { data } = (await response.json()) as { data: { messages: { subject: string }[] } };

  return data.messages[0]?.subject;
}

beforeAll(async () => {
  [owner, colleague] = await Promise.all([signIn('tim'), signIn('jane.austen')]);

  const { messageChannelMessageAssociations: links } = await graphql(
    '/graphql',
    `
      query ($mailbox: UUID!) {
        messageChannelMessageAssociations(
          filter: { messageChannelId: { eq: $mailbox } }
          first: 1
        ) {
          edges {
            node {
              messageId
            }
          }
        }
      }
    `,
    { mailbox }
  );

  messageId = links.edges[0].node.messageId;
});

afterAll(() => share('SHARE_EVERYTHING'));

test('a colleague reads only what the owner of the mailbox shares', async () => {
  const subject = await readSubject(owner);

  expect(await readSubject(colleague)).toBe(subject);

  await share('METADATA');

  // Twenty applies the change in the background. The panel looks for this exact text.
  await vi.waitFor(
    async () =>
      expect(await readSubject(colleague)).toBe('FIELD_RESTRICTED_ADDITIONAL_PERMISSIONS_REQUIRED'),
    { timeout: 20_000, interval: 500 }
  );
  expect(await readSubject(owner)).toBe(subject);
});

test('nobody makes a request out of an email they cannot see', async () => {
  await share('NONE');
  await vi.waitFor(async () => expect(await readSubject(colleague)).toBeUndefined(), {
    timeout: 20_000,
    interval: 500
  });

  expect(
    await callRoute('create-opportunity-from-email', { recordId: messageId }, colleague)
  ).toMatchObject({ status: 422, body: { code: 'MESSAGE_NOT_FOUND' } });
});
