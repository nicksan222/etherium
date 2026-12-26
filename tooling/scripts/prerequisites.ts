/**
 * Checks, before `bun run check` starts, that this machine has the pinned tools and both
 * projects installed, so a missing one is named with its fix instead of failing a later step.
 *
 * `--install` (`bun run check:setup`) first installs both lockfiles. It runs on a clean clone,
 * so it imports no package. Reports every problem and exits 1 when there is one.
 */
const root = Bun.fileURLToPath(new URL('../../', import.meta.url));

/**
 * `apps/twenty` is a project of its own because the Twenty CLI and server need its yarn.lock.
 * Corepack runs the Yarn version its manifest pins.
 */
const twentyApp = `${root}apps/twenty/`;

/** The locked install of each project, then the typed client, which an install resets. */
const installs = [
  { directory: root, command: ['bun', 'install', '--frozen-lockfile'] },
  { directory: twentyApp, command: ['corepack', 'yarn', 'install', '--immutable'] },
  { directory: twentyApp, command: ['bun', 'scripts/client-schema.ts'] }
];

export type Versions = {
  node: string | undefined;
  bun: string | undefined;
  yarn: string | undefined;
  twenty: string | undefined;
  rootInstalled: boolean;
  twentyAppInstalled: boolean;
};

/** Lists what must be fixed before the checks can run; an empty list means nothing. */
export function checkPrerequisites(found: Versions, required: Versions): string[] {
  const tools = [
    {
      name: 'node',
      fits: satisfies(found.node, `^${required.node}`),
      fix: 'Install the version in .nvmrc, for example with `nvm install`.'
    },
    {
      name: 'bun',
      fits: satisfies(found.bun, `>=${required.bun}`),
      fix: 'Run `bun upgrade`, or install it from https://bun.sh.'
    },
    {
      name: 'yarn',
      fits: found.yarn === required.yarn,
      fix: 'Corepack runs it: `npm install -g corepack`.'
    },
    {
      name: 'twenty',
      fits: found.twenty === required.twenty,
      fix: `Run \`npm install -g twenty@${required.twenty}\`.`
    }
  ] as const;
  const projects = [
    { name: 'root', installed: found.rootInstalled },
    { name: 'apps/twenty', installed: found.twentyAppInstalled }
  ];

  return [
    ...tools
      .filter(({ fits }) => !fits)
      .map(
        ({ name, fix }) =>
          `${name}: found ${found[name] ?? 'none'}, required ${required[name]}. ${fix}`
      ),
    ...projects
      .filter(({ installed }) => !installed)
      .map(({ name }) => `${name}: dependencies are not installed. Run \`bun run check:setup\`.`)
  ];
}

function satisfies(version: string | undefined, range: string): boolean {
  return version !== undefined && Bun.semver.satisfies(version, range);
}

/** The version a tool prints, or undefined when it cannot run. */
function versionOf(command: string[]): string | undefined {
  if (!Bun.which(command[0] ?? '')) return undefined;

  const { success, stdout } = Bun.spawnSync([...command, '--version'], { cwd: twentyApp });

  return success ? firstVersion(stdout.toString()) : undefined;
}

function firstVersion(text: string): string | undefined {
  return /\d+\.\d+\.\d+/.exec(text)?.[0];
}

async function requiredVersions(): Promise<Versions> {
  const manifest = await Bun.file(`${root}package.json`).json();
  const app = await Bun.file(`${twentyApp}package.json`).json();

  return {
    node: firstVersion(manifest.engines.node),
    bun: firstVersion(manifest.engines.bun),
    yarn: firstVersion(app.packageManager),
    twenty: firstVersion(app.devDependencies['twenty-sdk']),
    rootInstalled: true,
    twentyAppInstalled: true
  };
}

async function foundVersions(): Promise<Versions> {
  return {
    node: versionOf(['node']),
    bun: Bun.version,
    yarn: versionOf(['corepack', 'yarn']),
    twenty: versionOf(['twenty']),
    rootInstalled: await Bun.file(`${root}node_modules/vite-plus/package.json`).exists(),
    twentyAppInstalled: await Bun.file(`${twentyApp}node_modules/.yarn-state.yml`).exists()
  };
}

function install(): void {
  for (const { directory, command } of installs) {
    const { success } = Bun.spawnSync(command, {
      cwd: directory,
      stdio: ['inherit', 'inherit', 'inherit']
    });

    if (!success) throw new Error(`\`${command.join(' ')}\` failed in ${directory}`);
  }
}

if (import.meta.main) {
  if (process.argv.includes('--install')) install();

  const problems = checkPrerequisites(await foundVersions(), await requiredVersions());

  for (const problem of problems) console.error(`missing: ${problem}`);

  if (problems.length > 0) process.exitCode = 1;
}
