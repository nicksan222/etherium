/** Where a linted file sits in the repository. Every function accepts Windows separators. */

const posix = (path: string) => path.replaceAll('\\', '/');

function pathBelow(filename: string, directory: string): string | undefined {
  const path = posix(filename);
  const start = path.lastIndexOf(`/${directory}/`);

  return start < 0 ? undefined : path.slice(start + directory.length + 2);
}

/** The path inside `apps/twenty/src`, or undefined for any other file. */
export function twentySource(filename: string): string | undefined {
  return pathBelow(filename, 'apps/twenty/src');
}

/** The path inside `apps/twenty/scripts`, or undefined for any other file. */
export function twentyScript(filename: string): string | undefined {
  return pathBelow(filename, 'apps/twenty/scripts');
}

/** The path inside `apps/landing/src`, or undefined for any other file. */
export function landingSource(filename: string): string | undefined {
  return pathBelow(filename, 'apps/landing/src');
}

/** The path inside `tooling`, or undefined for any other file. */
export function toolingSource(filename: string): string | undefined {
  return twentySource(filename) || landingSource(filename)
    ? undefined
    : pathBelow(filename, 'tooling');
}

/** The top folder of a file in `apps/twenty/src`; an empty string for a file at its root. */
export function sourceFolder(filename: string): string | undefined {
  const path = twentySource(filename);

  return path?.includes('/') ? path.slice(0, path.indexOf('/')) : path && '';
}

/** Unit tests, integration tests and the installation support in `src/__tests__`. */
export function testFile(filename: string): boolean {
  return /\.(?:test|integration-test)\.[cm]?[jt]sx?$|\/__tests__\//.test(posix(filename));
}

/** Source of the apps, the packages and the tooling, without its tests. */
export function productionSource(filename: string): boolean {
  return (
    /\/(?:(?:apps\/(?:twenty|landing)|packages\/[^/]+)\/src|tooling)\//.test(posix(filename)) &&
    !testFile(filename)
  );
}

/** Files that run against a Twenty server: integration tests and their support in `src/__tests__`. */
export function integrationTestFile(filename: string): boolean {
  return /\.integration-test\.[cm]?[jt]sx?$|\/src\/__tests__\//.test(posix(filename));
}

/** The path inside `apps/twenty/src` a relative or `src/…` import points to. */
export function importedSource(filename: string, source: string): string | undefined {
  if (source.startsWith('src/')) return new URL(source, 'file:///').pathname.slice('/src/'.length);

  if (!source.startsWith('.')) return undefined;

  return twentySource(new URL(source, `file://${posix(filename).replace(/^\/*/, '/')}`).pathname);
}
