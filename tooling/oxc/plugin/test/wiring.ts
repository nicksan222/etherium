import type { UserConfig } from 'vite-plus';

type LintConfig = Pick<NonNullable<UserConfig['lint']>, 'rules' | 'overrides'>;

const prefix = 'events/';

/** Problems of the settings that exist, in the base configuration and in every override. */
function settingProblems(rules: string[], { rules: base, overrides = [] }: LintConfig): string[] {
  const settings = [base, ...overrides.map((override) => override.rules)]
    .flatMap((entries) => Object.entries(entries ?? {}))
    .filter(([name]) => name.startsWith(prefix));

  return settings.flatMap(([name, setting]) => {
    if (!rules.includes(name.slice(prefix.length)))
      return [`Remove ${name} from the lint configuration: the plugin has no such rule.`];

    return (Array.isArray(setting) ? setting[0] : setting) === 'error'
      ? []
      : [`Set ${name} to 'error' everywhere; excuse a single line in a comment on it.`];
  });
}

/**
 * The ways in which a rule can exist without protecting anything, one message each.
 *
 * `rules` are the names in the plugin registry, `files` the file names in the folder `rules`:
 * `<rule>.ts` implements a rule and `<rule>.test.ts` beside it proves it.
 */
export function wiringProblems(rules: string[], config: LintConfig, files: string[]): string[] {
  const unregistered = files
    .filter((file) => !file.endsWith('.test.ts'))
    .map((file) => file.replace(/\.ts$/, ''))
    .filter((rule) => !rules.includes(rule));

  const disabled = rules.filter((rule) => !Object.hasOwn(config.rules ?? {}, prefix + rule));

  const untested = rules.filter((rule) => !files.includes(`${rule}.test.ts`));

  return [
    ...unregistered.map((rule) => `Register ${rule} in tooling/oxc/plugin/index.ts.`),
    ...disabled.map((rule) => `Enable ${prefix}${rule} as 'error' in tooling/oxc/lint.ts.`),
    ...untested.map((rule) => `Write ${rule}.test.ts beside the rule.`),
    ...settingProblems(rules, config)
  ];
}
