import { requireMember } from '../domain/actor';
import type { Member } from '../domain/actor';
import { DomainError } from '../domain/domain-error';

/** The form of answer Twenty turns into an HTTP response with this status. */
type Refusal = {
  __twentyHttpResponse: true;
  status: number;
  body: { code: string; message: string };
};

/**
 * Runs a route for the person who called it. A refusal reaches the button as a message to show;
 * anything unexpected stays an error of the function, with its details in the server log only.
 */
export function memberRoute<T>(
  context: { workspaceMemberId: string | null },
  run: (actor: Member) => Promise<T>
): Promise<T | Refusal> {
  return publicRoute(async () => run(requireMember(context)));
}

/** Runs a route that anyone may call, with the same answers as `memberRoute`. */
export async function publicRoute<T>(run: () => Promise<T>): Promise<T | Refusal> {
  try {
    return await run();
  } catch (error) {
    if (!(error instanceof DomainError)) throw error;

    const { code, message } = error;

    return {
      __twentyHttpResponse: true,
      status: code === 'MEMBER_REQUIRED' ? 403 : 422,
      body: { code, message }
    };
  }
}

/** Reads the identifier of a record from the body of a request, which may hold anything. */
export function requireId(body: unknown, field: string): string {
  const value = readText(body, field);

  if (!/^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/i.test(value))
    throw new DomainError('REQUEST_INVALID', 'La richiesta non indica un record valido.');

  return value;
}

/** Reads a text the person wrote, or empty text when there is none. */
export function readText(body: unknown, field: string): string {
  const value = readField(body, field);

  return typeof value === 'string' ? value : '';
}

/** Reads a list of texts, or `undefined` when the request has none. */
export function readTexts(body: unknown, field: string): string[] | undefined {
  const value = readField(body, field);

  return Array.isArray(value) ? value.filter((item) => typeof item === 'string') : undefined;
}

/** Only a real `true` is a yes. */
export function readFlag(body: unknown, field: string): boolean {
  return readField(body, field) === true;
}

function readField(body: unknown, field: string): unknown {
  return typeof body === 'object' && body !== null && Object.hasOwn(body, field)
    ? (body as Record<string, unknown>)[field]
    : undefined;
}
