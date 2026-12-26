import { DomainError } from './domain-error';

/** Who runs a command. Only a cron or event function acts as the system, never a route. */
export type Actor = { kind: 'MEMBER'; memberId: string } | { kind: 'SYSTEM' };

/** A person, for what only a person may do. */
export type Member = Extract<Actor, { kind: 'MEMBER' }>;

/**
 * The person who called a route. Every route starts here: an API key passes `isAuthRequired`, has no
 * member, and would otherwise act with the permissions of the whole app.
 */
export function requireMember({ workspaceMemberId }: { workspaceMemberId: string | null }): Member {
  if (!workspaceMemberId)
    throw new DomainError('MEMBER_REQUIRED', 'Serve una persona autenticata.');

  return { kind: 'MEMBER', memberId: workspaceMemberId };
}
