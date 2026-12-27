import { describe, expect, it } from 'vite-plus/test';

import { requestInvitation } from './invitation';

const url = 'https://example.com/invitations';

const answering = (status: number) => async () => new Response(null, { status });

const unreachable = async () => {
  throw new TypeError('offline');
};

describe('requestInvitation', () => {
  it.each(['', 'name', 'name@', 'name@mail', 'a b@mail.it'])('rejects %j', async (email) => {
    expect(await requestInvitation({ email, url, send: unreachable })).toBe('invalid');
  });

  it('says that sign-ups are closed when there is nowhere to save them', async () => {
    expect(await requestInvitation({ email: 'name@mail.it', send: unreachable })).toBe('closed');
  });

  it('posts the trimmed email', async () => {
    const sent: [string, string | null][] = [];

    const outcome = await requestInvitation({
      email: ' name@mail.it ',
      url,
      send: async (target, { body }) => {
        sent.push([target, body.get('email')]);

        return new Response();
      }
    });

    expect(outcome).toBe('accepted');
    expect(sent).toEqual([[url, 'name@mail.it']]);
  });

  it.each([
    ['the server refuses it', answering(500)],
    ['the server cannot be reached', unreachable]
  ])('fails when %s', async (_, send) => {
    expect(await requestInvitation({ email: 'name@mail.it', url, send })).toBe('failed');
  });
});
