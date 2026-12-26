/**
 * ╭──────────────────────────────────────────────────────────────────────────────────────────╮
 * │ @file Keep every read of the environment in the few files that own it.                   │
 * │                                                                                          │
 * │ Prevents:                                                                                │
 * │ Code whose result depends on variables nobody passed in. The app reads them once in      │
 * │ `src/environment.ts`; besides it only `src/__tests__`, `apps/twenty/scripts` and         │
 * │ `tooling/scripts` may. The landing is static and never reads any, `astro:env` included.  │
 * │ Of an .astro file oxlint reads the frontmatter and the scripts, not the markup.          │
 * │                                                                                          │
 * │ Allowed:                                                                                 │
 * │   // apps/twenty/src/environment.ts                                                      │
 * │   export const publicUrl = process.env.PUBLIC_URL;                                       │
 * │                                                                                          │
 * │ Rejected:                                                                                │
 * │   // apps/twenty/src/logic-functions/send.ts                                             │
 * │   const url = process.env.PUBLIC_URL;                                                    │
 * │   const { env } = globalThis.process;                                                    │
 * │   import { env } from 'node:process';                                                    │
 * │                                                                                          │
 * │   // apps/landing/src/pages/index.astro                                                  │
 * │   const url = import.meta.env.PUBLIC_URL;                                                │
 * ╰──────────────────────────────────────────────────────────────────────────────────────────╯
 */

import { defineRule } from 'vite-plus/lint/plugins';
import type { Context, ESTree } from 'vite-plus/lint/plugins';

import { moduleEdges } from '../module-edges.ts';
import { sourceFolder, toolingSource, twentyScript, twentySource } from '../paths.ts';
import { member, reference, staticName } from '../syntax.ts';
import type { Reference } from '../syntax.ts';

const message =
  'Read the variable in apps/twenty/src/environment.ts and pass its value in; ' +
  'only that file, src/__tests__ and the scripts read the environment.';

const landingMessage =
  'Write the value in the landing source: it is a static site and never reads an environment.';

const globalEnvironments = new Set(['process.env', 'Bun.env', 'import.meta.env']);

function mayRead(filename: string): boolean {
  return (
    twentySource(filename) === 'environment.ts' ||
    sourceFolder(filename) === '__tests__' ||
    twentyScript(filename) !== undefined ||
    toolingSource(filename)?.startsWith('scripts/') === true
  );
}

function isEnvironment({ module, name }: Reference): boolean {
  if (module === undefined) return globalEnvironments.has(name);

  return /^(?:(?:node:)?process|bun)$/.test(module) && /^(?:\*\.)?(?:default\.)?env$/.test(name);
}

/** What a destructuring pattern, at any depth, takes its values from. */
function patternSource(context: Context, pattern: ESTree.Node): Reference | undefined {
  const { parent } = pattern;

  switch (parent?.type) {
    case 'VariableDeclarator':
      return parent.init ? reference(context, parent.init) : undefined;
    case 'AssignmentExpression':
      return reference(context, parent.right);
    case 'AssignmentPattern':
      return reference(context, parent.right) ?? patternSource(context, parent);
    case 'Property':
      return member(patternSource(context, parent.parent), staticName(parent.key, parent.computed));
    default:
      return undefined;
  }
}

export default defineRule({
  meta: { type: 'problem' },
  create(context) {
    if (mayRead(context.filename)) return {};

    const landing = /[\\/]apps[\\/]landing[\\/]/.test(context.filename);

    const report = (node: ESTree.Node) =>
      context.report({ node, message: landing ? landingMessage : message });

    const check = (node: ESTree.Node, found: Reference | undefined) => {
      if (found && isEnvironment(found)) report(node);
    };

    return {
      ...moduleEdges(context, ({ node, source, typeOnly, names }) => {
        if (source === undefined || typeOnly) return;

        if (
          source.startsWith('astro:env/') ||
          names.some((name) => isEnvironment({ module: source, name }))
        )
          report(node);
      }),
      MemberExpression(node) {
        check(node, reference(context, node));
      },
      Property(node) {
        if (node.parent.type === 'ObjectPattern') check(node, patternSource(context, node.value));
      }
    };
  }
});
