import { expect, test } from 'vite-plus/test';

import { graphqlServer, page } from '../__tests__/fakes/graphql-server';
import { messageRepository } from './message';

const message = (...participants: object[]) =>
  page('messages', [
    {
      subject: 'Matrimonio a giugno',
      messageParticipants: { edges: participants.map((node) => ({ node })) }
    }
  ]);

const read = (answer: object) => messageRepository(graphqlServer(answer).client).find('message-1');

test('reads the subject and who wrote', async () => {
  const sender = { handle: 'giulia@example.com', displayName: 'Giulia', person: null };

  expect(await read(message(sender))).toEqual({
    subject: 'Matrimonio a giugno',
    sender: { email: 'giulia@example.com', name: 'Giulia', person: null }
  });
  expect(await read(message({ ...sender, displayName: null, person: { id: 'person-1' } }))).toEqual(
    {
      subject: 'Matrimonio a giugno',
      sender: {
        email: 'giulia@example.com',
        name: '',
        person: { id: 'person-1', companyId: null }
      }
    }
  );
});

test('an email may have no sender, or not be there', async () => {
  expect(await read(message())).toMatchObject({ sender: null });
  expect(await read(message({ handle: '' }))).toMatchObject({ sender: null });
  expect(await read(page('messages', []))).toBeUndefined();
});

test('a subject the person may not read is empty', async () => {
  const subject = 'FIELD_RESTRICTED_ADDITIONAL_PERMISSIONS_REQUIRED';

  expect(await read(page('messages', [{ subject }]))).toEqual({ subject: '', sender: null });
});
