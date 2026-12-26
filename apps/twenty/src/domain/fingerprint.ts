import { createHash } from 'node:crypto';

export type JsonValue =
  | string
  | number
  | boolean
  | null
  | readonly JsonValue[]
  | { readonly [key: string]: JsonValue };

/** Everything an approval is given for. A change to any part of it needs a new approval. */
export type ApprovalSubject = {
  subjectType: 'OFFER';
  subjectId: string;
  recipient: string | null;
  account: string | null;
  amountMicros: string | null;
  currency: 'EUR' | null;
  content: JsonValue;
};

/** Writes JSON with sorted keys and no spaces, so equal values always give the same text. */
export function canonicalize(value: JsonValue): string {
  if (typeof value === 'number' && !Number.isFinite(value))
    throw new Error(`Only finite numbers can be written as JSON, not ${value}.`);

  if (typeof value !== 'object' || value === null) return JSON.stringify(value);

  if (isList(value)) return `[${value.map(canonicalize).join(',')}]`;

  const entries = Object.entries(value).toSorted(([a], [b]) => (a < b ? -1 : 1));

  return `{${entries.map(([key, item]) => `${JSON.stringify(key)}:${canonicalize(item)}`).join(',')}}`;
}

/** The SHA-256 of the canonical subject, in hexadecimal. */
export function fingerprint(subject: ApprovalSubject): string {
  return createHash('sha256').update(canonicalize(subject)).digest('hex');
}

/** `Array.isArray` does not narrow a readonly array. */
function isList(value: object): value is readonly JsonValue[] {
  return Array.isArray(value);
}
