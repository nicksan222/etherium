import { expect, test } from 'vite-plus/test';

import { lintRule } from '../test/lint-rule.ts';

const problem = (file: string, name: string, advice: string) =>
  `apps/twenty/src/domain/${file}: Do not use ${name} in src/domain; ${advice}`;

const time = (file: string, name: string) =>
  problem(file, name, 'take the current time as a parameter.');

const random = (file: string, name: string) =>
  problem(file, name, 'take the generated value as a parameter.');

const outside = (file: string, name: string) =>
  problem(file, name, 'do this work in src/commands or src/repositories and pass the result in.');

test('domain code may use the values it receives', async () => {
  const problems = await lintRule('domain-purity', {
    'apps/twenty/src/domain/values.ts': `export const at = (value: string) => new Date(value);
export const parsed = Date.parse('2026-01-01') + Date.UTC(2026, 0) + Math.max(1, 2);
export const copy = (...parts: [number, number]) => new Date(...parts);
export const names = { fetch: 1, process: 2, now: 3 };
export const read = (step: { process: string; fetch: number }) => step.process;
export const { max } = Math;`,
    'apps/twenty/src/domain/shadowed.ts': `import { Date as Day } from './day';
export const now = (Date: { now(): number }) => Date.now();
export const run = (fetch: () => void, process: () => void) => [fetch(), process()];
export const make = (Date: new () => object) => new Date();
export const day = () => [new Day(), Day.now()];
export const roll = (Math: { random(): number }) => {
  const { random } = Math;

  return random();
};`,
    'apps/twenty/src/domain/types.ts': `export type Load = typeof fetch;
export type Clock = typeof performance.now;
export const run = (load: Load, socket: WebSocket, wait: typeof setTimeout) => [load, socket, wait];
export interface Live extends WebSocket {}
export abstract class Feed implements EventSource {}`,
    'apps/twenty/src/domain/clock.test.ts': 'export const now = Date.now();',
    'apps/twenty/src/commands/clock.ts': 'export const now = [Date.now(), new Date(), fetch];',
    'apps/landing/src/domain/clock.ts': 'export const now = Date.now();'
  });

  expect(problems).toEqual([]);
});

test('domain code never reads the clock, randomness or the outside world', async () => {
  const problems = await lintRule('domain-purity', {
    'apps/twenty/src/domain/alias.ts': `const Clock = Date;
export const a = Clock.now();
export const b = new Clock();`,
    'apps/twenty/src/domain/asserted.ts': 'export const a = (Date as { now(): number }).now();',
    'apps/twenty/src/domain/clock.ts': `export const a = Date.now();
export const b = new Date();
export const c = Date();
export const d = performance.now();
export const e = Date?.['now']();
export const f = Temporal.Now.instant();`,
    'apps/twenty/src/domain/destructured.ts': `const { now } = Date;
const { random: roll = () => 0 } = Math;
const { crypto: { randomUUID } } = globalThis;
export const a = [now(), roll(), randomUUID()];`,
    'apps/twenty/src/domain/global.ts': `export const a = globalThis.Date.now();
export const b = new globalThis.Date();
export const c = globalThis['fetch'];
export const d = window.fetch;
export const e = self.crypto.randomUUID();`,
    'apps/twenty/src/domain/outside.ts': `export const a = fetch('https://example.com');
export const b = process.env.HOME;
export const c = setTimeout(() => {}, 1);
export const d = setInterval(() => {}, 1);
export const e = setImmediate(() => {});
export const f = [new XMLHttpRequest(), new WebSocket(''), new EventSource('')];`,
    'apps/twenty/src/domain/random.ts': `export const a = Math.random();
export const b = crypto.randomUUID();
export const c = crypto.getRandomValues(new Uint8Array(1));`,
    'apps/twenty/src/domain/value.ts': `const now = Date.now;
export const a = [now(), now()];
export const b = { load: fetch };
export const c = (clock = Date.now) => clock();`
  });

  expect(problems).toEqual(
    [
      time('alias.ts', 'Date.now'),
      time('alias.ts', 'the current Date'),
      time('asserted.ts', 'Date.now'),
      time('clock.ts', 'Date.now'),
      time('clock.ts', 'Date.now'),
      time('clock.ts', 'Temporal.Now'),
      time('clock.ts', 'performance'),
      time('clock.ts', 'the current Date'),
      time('clock.ts', 'the current Date'),
      random('destructured.ts', 'Math.random'),
      random('destructured.ts', 'crypto.randomUUID'),
      time('destructured.ts', 'Date.now'),
      time('global.ts', 'Date.now'),
      time('global.ts', 'the current Date'),
      outside('global.ts', 'fetch'),
      outside('global.ts', 'fetch'),
      random('global.ts', 'crypto.randomUUID'),
      outside('outside.ts', 'EventSource'),
      outside('outside.ts', 'WebSocket'),
      outside('outside.ts', 'XMLHttpRequest'),
      outside('outside.ts', 'fetch'),
      outside('outside.ts', 'process'),
      outside('outside.ts', 'setImmediate'),
      outside('outside.ts', 'setInterval'),
      outside('outside.ts', 'setTimeout'),
      random('random.ts', 'Math.random'),
      random('random.ts', 'crypto.getRandomValues'),
      random('random.ts', 'crypto.randomUUID'),
      time('value.ts', 'Date.now'),
      time('value.ts', 'Date.now'),
      outside('value.ts', 'fetch')
    ].toSorted()
  );
});
