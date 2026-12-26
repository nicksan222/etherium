/** Checks .astro files as text: oxlint reads only their TypeScript and skips files without any. */
import { layoutProblem } from '../oxc/plugin/rules/source-layout.ts';

const environment = /\b(?:import\.meta|process|Bun)\.env\b/;

export function astroProblems(files: ReadonlyMap<string, string>): string[] {
  return [...files]
    .filter(([path]) => path.endsWith('.astro'))
    .flatMap(([path, text]) => {
      const misplaced = layoutProblem(`/${path}`);
      const line = text.split('\n').findIndex((content) => environment.test(content)) + 1;

      return [
        ...(misplaced ? [`${path}: ${misplaced}`] : []),
        ...(line
          ? [`${path}:${line}: write the value here; the landing reads no environment.`]
          : [])
      ];
    });
}
