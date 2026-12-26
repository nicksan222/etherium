/**
 * ╭──────────────────────────────────────────────────────────────────────────────────────────╮
 * │ @file Keep the domain a function of its input.                                           │
 * │                                                                                          │
 * │ Prevents:                                                                                │
 * │ Domain code that reads the clock, generates identifiers or random values, starts timers  │
 * │ or reaches the network or the process. The same input must always give the same result.  │
 * │ Passing one of these functions as a value counts as using it. Types may name them, and   │
 * │ tests are exempt.                                                                        │
 * │                                                                                          │
 * │ Allowed:                                                                                 │
 * │   const due = (now: Date) => new Date(now.getTime() + day);                              │
 * │                                                                                          │
 * │ Rejected:                                                                                │
 * │   const due = () => new Date(Date.now() + day);                                          │
 * │   const id = crypto.randomUUID();                                                        │
 * ╰──────────────────────────────────────────────────────────────────────────────────────────╯
 */

import { defineRule } from 'vite-plus/lint/plugins';
import type { Context, ESTree } from 'vite-plus/lint/plugins';

import { sourceFolder, testFile } from '../paths.ts';
import { definition, reference } from '../syntax.ts';

const time = 'take the current time as a parameter.';

const random = 'take the generated value as a parameter.';

const outside = 'do this work in src/commands or src/repositories and pass the result in.';

const ambient = new Map([
  ['Date.now', time],
  ['Temporal.Now', time],
  ['performance', time],
  ['Math.random', random],
  ['crypto.randomUUID', random],
  ['crypto.getRandomValues', random],
  ['fetch', outside],
  ['XMLHttpRequest', outside],
  ['WebSocket', outside],
  ['EventSource', outside],
  ['process', outside],
  ['setTimeout', outside],
  ['setInterval', outside],
  ['setImmediate', outside]
]);

/** Parents that read an identifier as a type, which disappears before the code runs. */
const typePositions = new Set([
  'TSTypeReference',
  'TSTypeQuery',
  'TSQualifiedName',
  'TSInterfaceHeritage',
  'TSClassImplements'
]);

/** Globals and the names a pattern takes out of them. Later uses of a local name add nothing. */
function sourceIdentifiers(context: Context): Set<ESTree.Node> {
  const references = context.sourceCode.scopeManager.scopes
    .flatMap((scope) => scope.references)
    .filter(({ identifier }) => !typePositions.has(identifier.parent.type));

  const sources = references.filter(({ identifier, init }) =>
    init ? identifier.parent.type !== 'VariableDeclarator' : !definition(context, identifier)
  );

  return new Set(sources.map(({ identifier }) => identifier));
}

export default defineRule({
  meta: { type: 'problem' },
  create(context) {
    if (sourceFolder(context.filename) !== 'domain' || testFile(context.filename)) return {};

    function globalName(node: ESTree.Node): string | undefined {
      const target = reference(context, node);

      return target?.module === undefined ? target?.name : undefined;
    }

    function report(node: ESTree.Node, name: string, advice: string): void {
      context.report({ node, message: `Do not use ${name} in src/domain; ${advice}` });
    }

    function checkName(node: ESTree.Node): void {
      const name = globalName(node) ?? '';
      const advice = ambient.get(name);

      if (advice) report(node, name, advice);
    }

    return {
      Program: () => sourceIdentifiers(context).forEach(checkName),
      MemberExpression: checkName,
      CallExpression(node) {
        if (globalName(node.callee) === 'Date') report(node, 'the current Date', time);
      },
      NewExpression(node) {
        if (node.arguments.length === 0 && globalName(node.callee) === 'Date')
          report(node, 'the current Date', time);
      }
    };
  }
});
