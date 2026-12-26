/** The packages that register and run tests; their configuration entry points do not count. */
const runners =
  /^(?:vitest|vite-plus\/test|bun:test|node:test|jest|@jest\/globals|@?playwright\/test)(?!\/config$)(?:\/|$)/;

/** Whether a module specifier loads a test runner. */
export function testRunner(source: string): boolean {
  return runners.test(source);
}
