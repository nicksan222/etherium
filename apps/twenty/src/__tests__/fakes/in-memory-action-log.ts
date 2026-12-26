import type { ActionLogRepository } from 'src/repositories/action-log';

type StartArguments = Parameters<ActionLogRepository['start']>[0];

type Status = 'STARTED' | 'DONE' | 'FAILED';

type Entry = StartArguments & { status: Status; errorCode: string | null; startedAt: Date };

/** An action log that keeps the unique key in memory, as the index does in the database. */
export function inMemoryActionLog() {
  const entries: Entry[] = [];

  const add = (entry: StartArguments, startedAt: Date) =>
    entries.push({ ...entry, status: 'STARTED', errorCode: null, startedAt }) - 1;

  return {
    entries,
    /** Leaves a command started and never finished, as a stopped server would. */
    interrupted(idempotencyKey: string, startedAt: Date) {
      const subject = { type: 'offer', id: 'offer-1' };

      add(
        { idempotencyKey, command: '', actor: { kind: 'SYSTEM' }, subject, deleteAfter: '' },
        startedAt
      );
    },
    async start(entry: StartArguments) {
      const existing = entries.find((other) => other.idempotencyKey === entry.idempotencyKey);

      return existing ? { existing } : { id: String(add(entry, new Date())) };
    },
    async finish(id: string, outcome: Parameters<ActionLogRepository['finish']>[1]) {
      Object.assign(entries[Number(id)]!, outcome);
    }
  };
}
