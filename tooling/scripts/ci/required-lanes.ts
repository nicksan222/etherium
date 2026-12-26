/**
 * The `Test and build` gate: summarizes every CI job and fails unless each one succeeded.
 * The branch ruleset requires this one check, so a missing, skipped or cancelled job fails too.
 *
 * Usage: `RESULTS='${{ toJSON(needs) }}' bun tooling/scripts/ci/required-lanes.ts`
 */

/** Every other job of `ci.yml`, by id, with its name there. */
export const lanes: Readonly<Record<string, string>> = {
  hygiene: 'Code hygiene',
  types: 'Types',
  unit: 'Unit tests',
  twenty: 'Twenty app',
  landing: 'Landing page',
  integration: 'Integration tests',
  'schema-safety': 'Schema safety'
};

export type Results = Readonly<Record<string, { result: string }>>;

export function summarize(results: Results): { summary: string; passed: boolean } {
  const rows = Object.entries(lanes).map(([lane, name]) => ({
    name,
    result: results[lane]?.result ?? 'missing'
  }));
  const unlisted = Object.keys(results)
    .filter((job) => !Object.hasOwn(lanes, job))
    .map((name) => ({ name, result: 'not listed in required-lanes.ts' }));
  const checks = [...rows, ...unlisted];

  return {
    summary: [
      '## Test and build',
      '',
      '| Check | Result |',
      '| :--- | :--- |',
      ...checks.map(({ name, result }) => `| ${name} | ${result} |`)
    ].join('\n'),
    passed: checks.every(({ result }) => result === 'success')
  };
}

if (import.meta.main) {
  const { summary, passed } = summarize(JSON.parse(process.env.RESULTS ?? '{}') as Results);

  console.log(summary);

  if (!passed) process.exitCode = 1;
}
