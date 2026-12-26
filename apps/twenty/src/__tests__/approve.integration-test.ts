import { expect, test } from 'vite-plus/test';

import { callRoute, graphql, letApprove, signIn } from './people';
import { testServer } from './server';

const request = { recordId: '11111111-1111-4111-8111-111111111111' };

test('nobody and an API key cannot approve', async () => {
  expect(await callRoute('approve', request)).toMatchObject({ status: 403 });
  expect(await callRoute('approve', request, testServer.apiKey)).toMatchObject({
    status: 403,
    body: { code: 'MEMBER_REQUIRED' }
  });
});

test('a person can approve only once their role has the right', async () => {
  expect(await callRoute('approve', request, await signIn('phil.schiler'))).toMatchObject({
    status: 422,
    body: { code: 'APPROVAL_RIGHT_MISSING' }
  });

  await letApprove('phil.schiler');

  // The right is there now: what stops the request is that this approval does not exist.
  expect(await callRoute('approve', request, await signIn('phil.schiler'))).toMatchObject({
    status: 422,
    body: { code: 'APPROVAL_NOT_FOUND' }
  });
});

test('not even an administrator writes an approval or the log directly', async () => {
  const administrator = await signIn('tim');

  for (const mutation of [
    'mutation { createApproval(data: { status: VALID }) { id } }',
    'mutation { createActionLog(data: { status: DONE }) { id } }'
  ])
    await expect(graphql('/graphql', mutation, {}, administrator)).rejects.toThrow('permission');
});
