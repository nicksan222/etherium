import { expect, test } from 'vite-plus/test';

import { requireMember } from './actor';
import { DomainError } from './domain-error';

test('a signed-in person becomes the actor', () => {
  expect(requireMember({ workspaceMemberId: 'member-1' })).toEqual({
    kind: 'MEMBER',
    memberId: 'member-1'
  });
});

test.each([null, ''])('the caller %j, such as an API key, is refused', (workspaceMemberId) => {
  expect(() => requireMember({ workspaceMemberId })).toThrow(
    new DomainError('MEMBER_REQUIRED', 'Serve una persona autenticata.')
  );
});
