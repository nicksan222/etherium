import { expect, test } from 'vite-plus/test';

import { metadataServer } from '../__tests__/fakes/graphql-server';
import { memberRights } from './member-rights';

const answer = (workspaceMember: object | null) => ({ data: { currentUser: { workspaceMember } } });

const role = (...flags: string[]) => ({ permissionFlags: flags.map((flag) => ({ flag })) });

test.each([
  ['the right in one of two roles', answer({ roles: [role('AI'), role('APPROVE_OFFERS')] }), true],
  ['roles without the right', answer({ roles: [role('AI'), { permissionFlags: null }] }), false],
  ['no roles', answer({ roles: null }), false],
  ['no member', answer(null), false]
])('%s', async (_case, response, expected) => {
  expect(await memberRights(metadataServer(response).client).canApproveOffers()).toBe(expected);
});
