type Send = (
  url: string,
  init: { method: 'POST'; body: URLSearchParams }
) => Promise<Pick<Response, 'ok'>>;

/** `trap` is what the hidden field holds: people leave it empty, robots do not. */
type Invitation = { email: string; trap: string; url?: string; send: Send };

type Outcome = 'invalid' | 'closed' | 'failed' | 'accepted';

/** Without a `url` nothing can save the email, so the answer is never `accepted`. */
export async function requestInvitation({ email, trap, url, send }: Invitation): Promise<Outcome> {
  const address = email.trim();

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address)) return 'invalid';

  if (!url) return 'closed';

  try {
    const { ok } = await send(url, {
      method: 'POST',
      body: new URLSearchParams({ email: address, website: trap })
    });

    return ok ? 'accepted' : 'failed';
  } catch {
    return 'failed';
  }
}
