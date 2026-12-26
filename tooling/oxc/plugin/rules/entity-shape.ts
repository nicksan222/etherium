/**
 * ╭──────────────────────────────────────────────────────────────────────────────────────────╮
 * │ @file Each entity file defines one Twenty entity, exported where the CLI looks for it.   │
 * │                                                                                          │
 * │ Prevents:                                                                                │
 * │ Entities that Twenty silently skips, because it only reads a default export that calls   │
 * │ a `defineX` function by its own name, entities in the wrong folder, and several in one   │
 * │ file. Tests are exempt.                                                                  │
 * │                                                                                          │
 * │ Allowed:                                                                                 │
 * │   // apps/twenty/src/objects/event.ts                                                    │
 * │   export default defineObject({ … });                                                    │
 * │                                                                                          │
 * │ Rejected:                                                                                │
 * │   // apps/twenty/src/objects/event.ts                                                    │
 * │   const event = defineObject({ … });                                                     │
 * │   export default event;                                                                  │
 * │                                                                                          │
 * │   // apps/twenty/src/objects/event.ts                                                    │
 * │   export default defineField({ … });                                                     │
 * ╰──────────────────────────────────────────────────────────────────────────────────────────╯
 */

import type { Context, ESTree } from 'vite-plus/lint/plugins';
import { defineRule } from 'vite-plus/lint/plugins';

import { entityFolders, rootEntities } from '../entity-folders.ts';
import { sourceFolder, testFile, twentySource } from '../paths.ts';
import { reference, staticName } from '../syntax.ts';

/** The functions each folder or root file of `apps/twenty/src` may call. */
const factories = new Map(Object.entries({ ...entityFolders, ...rootEntities }));

const messages = {
  direct: (names: readonly string[]) =>
    `Write this entity as \`export default ${names.join(' | ')}({ … })\`, with the unaliased ` +
    'function from twenty-sdk/define: Twenty skips aliases and indirect exports.',
  move(factory: string) {
    const [home] = [...factories].find(([, names]) => names.includes(factory)) ?? [];

    if (!home)
      return (
        `Add a folder for ${factory} to tooling/oxc/plugin/entity-folders.ts and to the ` +
        'entryPoints in tooling/fallow.jsonc, then move this call to its own file there.'
      );

    const target = home in rootEntities ? home : `${home}/`;

    return `Give each entity its own file: move this ${factory} call to src/${target}.`;
  }
};

/**
 * The `defineX` functions a file may export an entity with; none outside entity files. Two kinds of
 * file sit beside entities without being one: the code steps of a workflow,
 * `workflows/<workflow>/<step>.code.ts`, and what components share, `front-components/shared/`.
 */
export function entityFactories(filename: string): readonly string[] {
  const path = twentySource(filename) ?? '';

  if (/^workflows\/.+\.code\.ts$|^front-components\/shared\//.test(path)) return [];

  return factories.get(sourceFolder(filename) || path) ?? [];
}

/** The SDK's name of the `defineX` function a call runs, whatever this file calls it. */
function calledFactory(context: Context, node: ESTree.CallExpression): string | undefined {
  const called = reference(context, node.callee);

  if (called?.module !== 'twenty-sdk/define') return undefined;

  return /^(?:\*\.)?(define[A-Z]\w*)$/.exec(called.name)?.[1];
}

/** `export default defineX({ … })` is the only form the Twenty CLI recognizes. */
function exportedDirectly(call: ESTree.CallExpression, factory: string): boolean {
  return (
    call.parent.type === 'ExportDefaultDeclaration' &&
    staticName(call.callee, false) === factory &&
    call.arguments[0]?.type === 'ObjectExpression'
  );
}

export default defineRule({
  meta: { type: 'problem' },
  create(context) {
    if (twentySource(context.filename) === undefined || testFile(context.filename)) return {};

    const allowed = entityFactories(context.filename);
    const calls = new Map<ESTree.CallExpression, string>();

    return {
      CallExpression(node) {
        const factory = calledFactory(context, node);

        if (factory) calls.set(node, factory);
      },
      'Program:exit'(program) {
        const [entity] =
          [...calls].find(
            ([node, name]) => allowed.includes(name) && exportedDirectly(node, name)
          ) ?? [];

        if (allowed.length > 0 && !entity)
          context.report({ node: program, message: messages.direct(allowed) });

        for (const [node, name] of calls) {
          // A misshapen call of the right kind is already covered by the report above.
          if (node === entity || (!entity && allowed.includes(name))) continue;

          context.report({ node, message: messages.move(name) });
        }
      }
    };
  }
});
