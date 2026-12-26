/**
 * Checks, before `yarn check` starts, that this machine has the pinned tools and both Yarn
 * projects installed, so a missing one is named with its fix instead of failing a later step.
 *
 * `node tooling/scripts/prerequisites.ts` reports and exits 1 on a problem. `--install` first
 * installs both lockfiles. It cannot be a Yarn script: on a clean clone Yarn runs none before
 * the first install. For the same reason it imports only Node modules.
 */
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../', import.meta.url));

/** The two Yarn projects; `apps/twenty` keeps its own lockfile because the Twenty CLI needs it. */
const projects = { root, twentyApp: `${root}apps/twenty/` };

const installCommand = 'node tooling/scripts/prerequisites.ts --install';

export type Versions = {
  node: string | undefined;
  yarn: string | undefined;
  twenty: string | undefined;
  rootInstalled: boolean;
  twentyAppInstalled: boolean;
};

/** Compares the numeric parts of two versions, like the callback of `Array.sort`. */
function compareVersions(left: string, right: string): number {
  return left.localeCompare(right, 'en', { numeric: true });
}

function supportedNode(found: string | undefined, required: string | undefined): boolean {
  if (!found || !required) return false;

  return found.split('.')[0] === required.split('.')[0] && compareVersions(found, required) >= 0;
}

/** Lists what must be fixed before the checks can run; an empty list means nothing. */
export function checkPrerequisites(found: Versions, required: Versions): string[] {
  const problems: string[] = [];
  const mismatch = (tool: 'node' | 'yarn' | 'twenty', fix: string) =>
    `${tool}: found ${found[tool] ?? 'none'}, required ${required[tool]}. ${fix}`;

  if (!supportedNode(found.node, required.node))
    problems.push(
      mismatch('node', 'Install the version in .nvmrc, for example with `nvm install`.')
    );

  if (found.yarn !== required.yarn) problems.push(mismatch('yarn', 'Run `corepack enable`.'));

  if (found.twenty !== required.twenty)
    problems.push(mismatch('twenty', `Run \`npm install -g twenty@${required.twenty}\`.`));

  if (!found.rootInstalled)
    problems.push(`The root dependencies are not installed. Run \`${installCommand}\`.`);

  if (!found.twentyAppInstalled)
    problems.push(`The apps/twenty dependencies are not installed. Run \`${installCommand}\`.`);

  return problems;
}

/** The first version number a command prints, or undefined when it cannot run. */
function versionOf(command: string): string | undefined {
  const { status, stdout } = spawnSync(command, ['--version'], { cwd: root, encoding: 'utf8' });

  return status === 0 ? /\d+\.\d+\.\d+/.exec(stdout)?.[0] : undefined;
}

function installed(project: string): boolean {
  return existsSync(`${project}node_modules/.yarn-state.yml`);
}

function pinned(text: string | undefined): string {
  const version = text && /\d+\.\d+\.\d+/.exec(text)?.[0];

  if (!version) throw new Error(`No pinned version in ${text}`);

  return version;
}

function requiredVersions(): Versions {
  const manifest = JSON.parse(readFileSync(`${projects.root}package.json`, 'utf8'));
  const twenty = JSON.parse(readFileSync(`${projects.twentyApp}package.json`, 'utf8'));

  return {
    node: pinned(manifest.engines.node),
    yarn: pinned(manifest.packageManager),
    twenty: pinned(twenty.devDependencies['twenty-sdk']),
    rootInstalled: true,
    twentyAppInstalled: true
  };
}

function install(): void {
  for (const project of Object.values(projects)) {
    // `corepack yarn` uses the pinned Yarn even before `corepack enable`.
    const { status, error } = spawnSync('corepack', ['yarn', 'install', '--immutable'], {
      cwd: project,
      stdio: 'inherit'
    });

    if (status !== 0) throw new Error(`yarn install failed in ${project}`, { cause: error });
  }
}

if (import.meta.main) {
  if (process.argv.includes('--install')) install();

  const problems = checkPrerequisites(
    {
      node: process.versions.node,
      yarn: versionOf('yarn'),
      twenty: versionOf('twenty'),
      rootInstalled: installed(projects.root),
      twentyAppInstalled: installed(projects.twentyApp)
    },
    requiredVersions()
  );

  for (const problem of problems) console.error(`missing: ${problem}`);

  if (problems.length > 0) process.exitCode = 1;
}
