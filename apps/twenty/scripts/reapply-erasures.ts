/**
 * Keeps a register of the people we erased outside Twenty, because restoring a backup brings them
 * back. It holds an identifier and a date for each, nothing else about them.
 *
 * `bun apps/twenty/scripts/reapply-erasures.ts --save <file>` adds the latest erasures to the
 * register: run it after every erasure, and keep the file away from the backups of Twenty.
 * Without `--save` it erases again whoever a restored backup brought back. Both need
 * `TWENTY_API_URL` and the `TWENTY_API_KEY` of an administrator.
 */
import { readFile, writeFile } from 'node:fs/promises';

import { erasePersonCommand } from 'src/commands/erase-person';
import { formatErasure, parseErasures } from 'src/domain/erasure';
import type { Erasure } from 'src/domain/erasure';
import { readAll } from 'src/repositories/all-pages';
import { eraseRepository } from 'src/repositories/erase-person';
import { CoreApiClient } from 'twenty-client-sdk/core';

/** Adds to the register what the log knows and the register does not. */
export async function saveErasures(register: string, client = new CoreApiClient()) {
  const known = parseErasures(register);
  const latest = (await readErasures(client)).filter(
    ({ personId }) => !known.some((erasure) => erasure.personId === personId)
  );

  return [...known, ...latest].map(formatErasure).join('');
}

/** One that stopped halfway counts too: somebody asked for it. */
async function readErasures(client: CoreApiClient): Promise<Erasure[]> {
  const entries = await readAll(async (after) => {
    const { actionLogs } = await client.query({
      actionLogs: {
        __args: {
          filter: { command: { eq: erasePersonCommand }, status: { neq: 'FAILED' } },
          first: 200,
          after
        },
        edges: { node: { subjectId: true, createdAt: true } },
        pageInfo: { hasNextPage: true, endCursor: true }
      }
    });

    return actionLogs;
  });

  return entries.map(({ subjectId, createdAt }) => ({
    personId: String(subjectId),
    erasedAt: String(createdAt)
  }));
}

/** Erases again everybody in the register who is back, and says how many there were. */
export async function reapplyErasures(register: string, people = eraseRepository()) {
  let erased = 0;

  for (const { personId } of parseErasures(register))
    if (await people.exists(personId)) {
      await people.destroy(personId);
      erased += 1;
    }

  return erased;
}

if (import.meta.main) {
  const isSaving = process.argv.includes('--save');
  const file = process.argv.slice(2).find((argument) => argument !== '--save');

  if (!file) throw new Error('Say which file holds the register of erasures.');

  const register = await readFile(file, { encoding: 'utf8', flag: isSaving ? 'a+' : 'r' });

  if (isSaving) await writeFile(file, await saveErasures(register));
  else console.log(`${await reapplyErasures(register)} people erased again.`);
}
