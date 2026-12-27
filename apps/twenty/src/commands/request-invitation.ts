import { DomainError } from '../domain/domain-error';
import { parseEmail } from '../domain/email-address';
import type { InvitationRepository, Invitee } from '../repositories/invitation';

/**
 * Saves who asked for an invitation on the public site. Anyone can call it, so it never tells
 * whether an address was already known.
 */
export async function requestInvitation(
  { email: text, trap, now }: { email: string; trap: string; now: Date },
  invitations: InvitationRepository
): Promise<void> {
  const email = parseEmail(text);

  if (!email) throw new DomainError('EMAIL_INVALID', 'Serve un’email, come nome@posta.it.');

  // People do not see this field; robots fill in every one.
  if (trap) return;

  const known = (await invitations.findByEmail(email)) ?? (await add(email, now, invitations));

  if (known?.inTrash) await invitations.restore(known.id);

  if (known && (known.inTrash || !known.requestedAt)) await invitations.invite(known.id, now);
}

/** Adds a person, or returns the one a simultaneous request has just added. */
async function add(
  email: string,
  now: Date,
  invitations: InvitationRepository
): Promise<Invitee | undefined> {
  try {
    await invitations.create(email, now);

    return undefined;
  } catch (error) {
    const known = await invitations.findByEmail(email);

    if (!known) throw error;

    return known;
  }
}
