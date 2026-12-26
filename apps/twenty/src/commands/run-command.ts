import type { Actor } from '../domain/actor';
import { addDays } from '../domain/calendar-date';
import { DomainError } from '../domain/domain-error';
import type { ActionLogRepository } from '../repositories/action-log';

/** Longer than Twenty lets a function run, so an older unfinished command was interrupted. */
const interruptedAfterMilliseconds = 15 * 60_000;

const retentionDays = 730;

type Command<T> = {
  command: string;
  actor: Actor;
  subject: { type: string; id: string };
  idempotencyKey: string;
  actionLog: ActionLogRepository;
  execute: () => Promise<T>;
};

export type CommandResult<T> =
  | { status: 'DONE'; value: T }
  | { status: 'ALREADY_DONE' }
  | { status: 'IN_PROGRESS' }
  | { status: 'PREVIOUS_ATTEMPT_FAILED' };

/**
 * Runs a critical change at most once for each key and records it. The unique key in the database
 * decides between simultaneous calls. Whatever `execute` throws is recorded by its code only, since
 * its text may hold personal data.
 */
export async function runCommand<T>(input: Command<T>): Promise<CommandResult<T>> {
  const { actionLog, execute, ...entry } = input;
  const today = new Date().toISOString().slice(0, 10);
  const started = await actionLog.start({ ...entry, deleteAfter: addDays(today, retentionDays) });

  if ('existing' in started) return { status: statusOf(started.existing) };

  let value: T;

  try {
    value = await execute();
  } catch (error) {
    const errorCode = error instanceof DomainError ? error.code : 'UNEXPECTED';

    await actionLog.finish(started.id, { status: 'FAILED', errorCode, finishedAt: new Date() });

    throw error;
  }

  await actionLog.finish(started.id, {
    status: 'DONE',
    errorCode: null,
    finishedAt: new Date()
  });

  return { status: 'DONE', value };
}

/** Like `runCommand`, but after a failed attempt it tries again under the next key: `key:2`, … */
export async function retryCommand<T>(input: Command<T>): Promise<CommandResult<T>> {
  let result = await runCommand(input);

  for (let attempt = 2; result.status === 'PREVIOUS_ATTEMPT_FAILED'; attempt += 1)
    result = await runCommand({ ...input, idempotencyKey: `${input.idempotencyKey}:${attempt}` });

  return result;
}

function statusOf({
  status,
  startedAt
}: {
  status: 'STARTED' | 'DONE' | 'FAILED';
  startedAt: Date;
}) {
  if (status === 'DONE') return 'ALREADY_DONE';

  const running =
    status === 'STARTED' && Date.now() - startedAt.getTime() < interruptedAfterMilliseconds;

  return running ? 'IN_PROGRESS' : 'PREVIOUS_ATTEMPT_FAILED';
}

/** The value of a command that had to run now. Anything else is a refusal the person can read. */
export function requireDone<T>(result: CommandResult<T>): T {
  if (result.status === 'DONE') return result.value;

  throw result.status === 'ALREADY_DONE'
    ? new DomainError('ALREADY_DONE', 'Questa operazione è già stata eseguita.')
    : new DomainError('IN_PROGRESS', 'Questa operazione è già in corso: riprova tra poco.');
}
