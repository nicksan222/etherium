type Send = (
  url: string,
  init: { method: 'POST'; body: URLSearchParams }
) => Promise<Pick<Response, 'ok'>>;

type Invitation = { email: string; url?: string; send: Send };

type Outcome = 'invalid' | 'closed' | 'failed' | 'accepted';

/** Without a `url` nothing can save the email, so the answer is never `accepted`. */
export async function requestInvitation({ email, url, send }: Invitation): Promise<Outcome> {
  const address = email.trim();

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address)) return 'invalid';

  if (!url) return 'closed';

  try {
    const { ok } = await send(url, {
      method: 'POST',
      body: new URLSearchParams({ email: address })
    });

    return ok ? 'accepted' : 'failed';
  } catch {
    return 'failed';
  }
}
