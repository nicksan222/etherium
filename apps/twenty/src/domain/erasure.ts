import { DomainError } from './domain-error';

/** What the register outside Twenty keeps, to erase the person again after restoring a backup. */
export type Erasure = { personId: string; erasedAt: string };

/** The copies the code cannot delete, in the words shown to whoever erases a person. */
export const remainingCopies: readonly string[] = [
  'Le email nella casella email collegata e quelle già importate in Twenty: vanno eliminate a mano.',
  'I backup, fino alla loro scadenza.',
  'Le richieste di approvazione e i documenti già inviati, con il destinatario e il nome di chi ha accettato.',
  'I nomi nei titoli di trattative, offerte ed eventi, nelle note e nelle attività.',
  'I nomi e gli indirizzi nelle sedi, nei fornitori, nelle richieste e nelle interazioni.'
];

/** Picks the two fields by name, so nothing else about the person reaches the register. */
export function formatErasure({ personId, erasedAt }: Erasure): string {
  return `${JSON.stringify({ personId, erasedAt })}\n`;
}

/** Reads the whole register or refuses it: a skipped line would bring an erased person back. */
export function parseErasures(text: string): Erasure[] {
  const erasures = new Map<string, Erasure>();

  for (const [index, line] of text.split('\n').entries()) {
    if (line.trim() === '') continue;

    const erasure = parseLine(line, index + 1);

    if (!erasures.has(erasure.personId)) erasures.set(erasure.personId, erasure);
  }

  return [...erasures.values()];
}

function parseLine(line: string, lineNumber: number): Erasure {
  let value: unknown;

  try {
    value = JSON.parse(line);
  } catch (error) {
    throw invalidLine(lineNumber, { cause: error });
  }

  if (!isErasure(value)) throw invalidLine(lineNumber);

  return { personId: value.personId, erasedAt: value.erasedAt };
}

function invalidLine(lineNumber: number, options?: ErrorOptions): DomainError {
  return new DomainError(
    'ERASURE_REGISTER_INVALID',
    `Il registro delle cancellazioni non è leggibile alla riga ${lineNumber}.`,
    options
  );
}

function isErasure(value: unknown): value is Erasure {
  if (typeof value !== 'object' || value === null) return false;

  const { personId, erasedAt } = value as Partial<Record<keyof Erasure, unknown>>;

  return isUuid(personId) && isInstant(erasedAt);
}

function isUuid(value: unknown): boolean {
  return typeof value === 'string' && /^[\da-f]{8}(-[\da-f]{4}){3}-[\da-f]{12}$/.test(value);
}

/** Accepts only what `toISOString` writes, which also rules out days that do not exist. */
function isInstant(value: unknown): boolean {
  if (typeof value !== 'string') return false;

  const date = new Date(value);

  return !Number.isNaN(date.getTime()) && date.toISOString() === value;
}
