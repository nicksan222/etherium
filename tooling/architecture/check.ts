/**
 * Checks what no single file shows: identifiers written twice, relations with one side, domain
 * files and commands without a test, and packages the Twenty app does not declare. It also reads the
 * .astro files, because oxlint skips those without TypeScript.
 *
 * `bun run architecture:check` reports every problem and exits 1 when there is one.
 */
import { sourceFolder, testFile } from '../oxc/plugin/paths.ts';
import { appProgram } from './app-program.ts';
import { astroProblems } from './astro-files.ts';
import { repeatedIdentifiers, sharedIdentifiers } from './identifiers.ts';
import { undeclaredPackages } from './packages.ts';
import { unpairedRelations } from './relations.ts';

const root = Bun.fileURLToPath(new URL('../../', import.meta.url));

/** Problems of a repository given as file contents by path, relative to the root. */
export function architectureProblems(files: ReadonlyMap<string, string>): string[] {
  const program = appProgram(files);

  return [
    ...repeatedIdentifiers(program),
    ...sharedIdentifiers(program),
    ...unpairedRelations(program),
    ...missingTests([...files.keys()]),
    ...undeclaredPackages(program),
    ...astroProblems(files)
  ];
}

const testedFolders = new Set(['domain', 'commands']);

function missingTests(paths: string[]): string[] {
  return paths
    .filter((path) => testedFolders.has(sourceFolder(`/${path}`) ?? ''))
    .filter((path) => /\.tsx?$/.test(path) && !testFile(path))
    .map((path) => ({ path, test: path.replace(/\.tsx?$/, '.test.ts') }))
    .filter(({ test }) => !paths.includes(test))
    .map(({ path, test }) => `${path}: add its unit test in ${test}.`);
}

/** The files of the apps on disk, new ones included; git leaves out what is installed or generated. */
async function appFiles(): Promise<Map<string, string>> {
  const { success, stdout, stderr } = Bun.spawnSync(
    ['git', 'ls-files', '-z', '--cached', '--others', '--exclude-standard', 'apps'],
    { cwd: root }
  );

  if (!success) throw new Error(`git ls-files failed: ${stderr.toString()}`);

  const files = new Map<string, string>();

  for (const path of stdout.toString().split('\0').filter(isRead)) {
    const file = Bun.file(`${root}${path}`);

    // Git still lists a file deleted from disk until the deletion is staged.
    if (await file.exists()) files.set(path, await file.text());
  }

  return files;
}

function isRead(path: string): boolean {
  return /\.(?:tsx?|astro)$|\/(?:package|tsconfig)\.json$/.test(path);
}

if (import.meta.main) {
  const problems = architectureProblems(await appFiles());

  for (const problem of problems) console.error(`architecture: ${problem}`);

  if (problems.length > 0) process.exitCode = 1;
}
