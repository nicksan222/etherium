import { spawnSync } from 'node:child_process';
import { delimiter, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { testServer } from './server';

const appDirectory = fileURLToPath(new URL('../../', import.meta.url));

export type TwentyCliResult =
  | { ok: true; data: unknown }
  | { ok: false; error: { code: string; message: string } };

/** Drops `node_modules/.bin`, so the global CLI runs and not one a dependency brings along. */
function globalPath(): string {
  return (process.env.PATH ?? '')
    .split(delimiter)
    .filter((entry) => !entry.endsWith(join('node_modules', '.bin')))
    .join(delimiter);
}

/** Runs the pinned Twenty CLI against the test server and returns its JSON document. */
export function runTwenty(cliArguments: string[]): TwentyCliResult {
  const { stdout, status, error } = spawnSync('twenty', [...cliArguments, '--json'], {
    cwd: appDirectory,
    encoding: 'utf8',
    // The first install answers with the whole plan, larger than the 1 MB Node allows by default.
    maxBuffer: 64 * 1024 * 1024,
    env: {
      ...process.env,
      PATH: globalPath(),
      TWENTY_API_URL: testServer.apiUrl,
      TWENTY_API_KEY: testServer.apiKey
    },
    stdio: ['ignore', 'pipe', 'inherit']
  });

  if (error) throw new Error('The Twenty CLI did not start.', { cause: error });

  try {
    return JSON.parse(stdout) as TwentyCliResult;
  } catch (cause) {
    throw new Error(`twenty ${cliArguments.join(' ')} exited with ${status} and no JSON.`, {
      cause
    });
  }
}
