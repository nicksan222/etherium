/**
 * ╭──────────────────────────────────────────────────────────────────────────────────────────╮
 * │ @file Keep both apps in their planned folders, with one naming style.                    │
 * │                                                                                          │
 * │ Prevents:                                                                                │
 * │ Folders and loose root files outside the plan, names in the wrong case, catch-all files  │
 * │ named utils, helpers or common, and index files that only re-export other modules.       │
 * │                                                                                          │
 * │ Allowed:                                                                                 │
 * │   apps/twenty/src/domain/money.ts                                                        │
 * │   apps/twenty/src/objects/event.ts                                                       │
 * │   apps/landing/src/components/EventCard.astro                                            │
 * │   apps/landing/src/pages/events/[slug].astro                                             │
 * │                                                                                          │
 * │ Rejected:                                                                                │
 * │   apps/twenty/src/utils/money.ts                                                         │
 * │   apps/twenty/src/domain/Money.ts                                                        │
 * │   apps/landing/src/lib/a.ts                                                              │
 * │   // apps/twenty/src/domain/index.ts                                                     │
 * │   export * from './money';                                                               │
 * ╰──────────────────────────────────────────────────────────────────────────────────────────╯
 */

import type { Context, ESTree } from 'vite-plus/lint/plugins';
import { defineRule } from 'vite-plus/lint/plugins';

import { entityFolders, rootEntities } from '../entity-folders.ts';
import { landingSource, twentySource } from '../paths.ts';
import { definition } from '../syntax.ts';

type Plan = { app: string; folders: readonly string[]; rootFiles: readonly string[] };

const twenty: Plan = {
  app: 'apps/twenty',
  folders: [
    'constants',
    'domain',
    'commands',
    'repositories',
    '__tests__',
    ...Object.keys(entityFolders)
  ],
  rootFiles: [...Object.keys(rootEntities), 'environment.ts']
};

const landing: Plan = {
  app: 'apps/landing',
  folders: ['pages', 'layouts', 'components', 'styles', 'assets', 'i18n'],
  rootFiles: []
};

const catchAll = /^(?:utils|helpers|common)(?:\.|$)/i;

const kebab = '[a-z0-9]+(?:-[a-z0-9]+)*';

const kebabFolder = new RegExp(`^${kebab}$`);

/** Only `.ts` and `.tsx`: Twenty silently skips entities in any other file. */
const kebabFile = new RegExp(`^${kebab}(?:(?:\\.test)?\\.tsx?|\\.integration-test\\.ts)$`);

const astroFile = /^[A-Z][A-Za-z0-9]*\.astro$/;

/** Astro turns page paths into URLs: `[slug]`, `[...path]` and endpoints such as `rss.xml.ts`. */
const parameter = '\\[(?:\\.{3})?\\w+\\]';

const route = new RegExp(`^(?:${kebab}|${parameter})(?:-(?:${kebab}|${parameter}))*(?:\\.\\w+)*$`);

const messages = {
  catchAll: 'Name this file or folder after what it holds instead of utils, helpers or common.',
  folder: (app: string, folders: readonly string[]) =>
    `Move this file to a folder of ${app}/src: ${folders.join(', ')}.`,
  kebab:
    'Name files and folders in kebab-case and end files in .ts or .tsx, unit tests in .test.ts or ' +
    '.test.tsx and integration tests in .integration-test.ts.',
  astro: 'Name Astro components and layouts in PascalCase, such as EventCard.astro.',
  route:
    'Name pages after their URL in kebab-case, or after a route parameter such as [slug].astro.',
  reexport: 'Import from the file that defines the value and delete this re-export.'
};

function nameProblem(folders: string[], file: string): string | undefined {
  if (!folders.every((folder) => kebabFolder.test(folder))) return messages.kebab;

  if (file.endsWith('.astro')) return astroFile.test(file) ? undefined : messages.astro;

  return kebabFile.test(file) ? undefined : messages.kebab;
}

function placeProblem({ app, folders, rootFiles }: Plan, path: string): string | undefined {
  const [top = '', ...rest] = path.split('/');
  const file = rest.pop();
  const rootFile = top.replace(/\.(?:integration-)?test\./, '.');

  if (file === undefined && rootFiles.includes(rootFile)) return undefined;

  if (file === undefined || !folders.includes(top)) return messages.folder(app, folders);

  // The Twenty CLI writes the code steps of a workflow to `workflows/<workflow>/<step>.code.ts`.
  if (top === 'workflows') return nameProblem(rest, file.replace(/\.code\.ts$/, '.ts'));

  if (top !== 'pages') return nameProblem(rest, file);

  return [...rest, file].every((segment) => route.test(segment)) ? undefined : messages.route;
}

/** What to change about where a file sits or how it is named. */
export function layoutProblem(filename: string): string | undefined {
  const twentyPath = twentySource(filename);
  const path = twentyPath ?? landingSource(filename);

  if (path === undefined) return undefined;

  if (path.split('/').some((segment) => catchAll.test(segment))) return messages.catchAll;

  return placeProblem(twentyPath === undefined ? landing : twenty, path);
}

const imported = (context: Context, node: ESTree.Node) =>
  definition(context, node)?.type === 'ImportBinding';

export default defineRule({
  meta: { type: 'problem' },
  create(context) {
    const path = twentySource(context.filename) ?? landingSource(context.filename);

    if (path === undefined) return {};

    const program = (node: ESTree.Program) => {
      const message = layoutProblem(context.filename);

      if (message) context.report({ node, message });
    };

    if (!/(?:^|\/)index\.[cm]?[jt]sx?$/.test(path)) return { Program: program };

    const report = (node: ESTree.Node) => context.report({ node, message: messages.reexport });

    return {
      Program: program,
      ExportAllDeclaration: report,
      ExportNamedDeclaration(node) {
        if (node.source || node.specifiers.some(({ local }) => imported(context, local)))
          report(node);
      },
      ExportDefaultDeclaration(node) {
        if (imported(context, node.declaration)) report(node);
      }
    };
  }
});
