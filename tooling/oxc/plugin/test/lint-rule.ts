import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';

const root = join(import.meta.dirname, '../../../..');

const plugin = join(import.meta.dirname, '../index.ts');

const oxlint = join(
  dirname(Bun.resolveSync('oxlint/package.json', dirname(Bun.resolveSync('vite-plus', root)))),
  'bin/oxlint'
);

type Diagnostic = { filename: string; message: string };

function run(directory: string, config: string): Diagnostic[] {
  const { stdout, stderr } = Bun.spawnSync(
    [process.execPath, oxlint, '--config', config, '--no-ignore', '--format', 'json', directory],
    { cwd: directory }
  );

  try {
    return JSON.parse(stdout.toString()).diagnostics;
  } catch (cause) {
    throw new Error(`oxlint did not run: ${stdout}${stderr}`, { cause });
  }
}

/**
 * Runs the real oxlint with one rule on temporary files and returns `path: message` for each
 * finding, sorted. Paths are relative to the repository root, such as `apps/twenty/src/a.ts`.
 */
export function lintRule(rule: string, files: Record<string, string>): Promise<string[]> {
  return lintFiles(
    {
      jsPlugins: [{ name: 'events', specifier: plugin }],
      rules: { [`events/${rule}`]: 'error' }
    },
    files
  );
}

/** Like `lintRule`, with any configuration. Only the rules it names run. */
export async function lintFiles(config: object, files: Record<string, string>): Promise<string[]> {
  const directory = mkdtempSync(join(tmpdir(), 'events-lint-'));
  const configFile = join(directory, 'oxlintrc.json');

  try {
    await Bun.write(configFile, JSON.stringify({ ...config, categories: { correctness: 'off' } }));

    for (const [path, source] of Object.entries(files))
      await Bun.write(join(directory, path), source);

    return run(directory, configFile)
      .map(({ filename, message }) => `${filename}: ${message}`)
      .toSorted();
  } finally {
    rmSync(directory, { recursive: true });
  }
}
