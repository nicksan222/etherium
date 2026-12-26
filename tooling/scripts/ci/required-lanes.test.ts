import { expect, test } from 'vite-plus/test';

import { lanes, summarize } from './required-lanes.ts';
import type { Results } from './required-lanes.ts';

type Workflow = { jobs: Record<string, { name: string; needs?: string[]; if?: string }> };

const passing: Results = Object.fromEntries(
  Object.keys(lanes).map((lane) => [lane, { result: 'success' }])
);

test('passes when every lane succeeded', () => {
  const { summary, passed } = summarize(passing);

  expect(passed).toBe(true);
  expect(summary).toContain('| Unit tests | success |');
});

test.for(['failure', 'cancelled', 'skipped'])('fails and names a lane that is %s', (result) => {
  const { summary, passed } = summarize({ ...passing, unit: { result } });

  expect(passed).toBe(false);
  expect(summary).toContain(`| Unit tests | ${result} |`);
});

test('fails and names a lane that did not report', () => {
  const { unit: _, ...others } = passing;
  const { summary, passed } = summarize(others);

  expect(passed).toBe(false);
  expect(summary).toContain('| Unit tests | missing |');
});

test('fails and names a job that is not a lane', () => {
  const { summary, passed } = summarize({ ...passing, docs: { result: 'success' } });

  expect(passed).toBe(false);
  expect(summary).toContain('| docs | not listed in required-lanes.ts |');
});

test('the required check waits for every other job, and each one is a lane', async () => {
  const workflow = Bun.file(new URL('../../../.github/workflows/ci.yml', import.meta.url));
  const { 'test-and-build': gate, ...jobs } = (Bun.YAML.parse(await workflow.text()) as Workflow)
    .jobs;

  // The branch ruleset requires this exact name.
  expect(gate).toMatchObject({ name: 'Test and build', if: '${{ always() }}' });
  expect(gate?.needs?.toSorted()).toEqual(Object.keys(jobs).toSorted());
  expect(Object.fromEntries(Object.entries(jobs).map(([job, { name }]) => [job, name]))).toEqual(
    lanes
  );
});
