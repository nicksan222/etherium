/**
 * ╭──────────────────────────────────────────────────────────────────────────────────────────╮
 * │ @file Replace imports climbing two or more folders with aliases.                         │
 * │                                                                                          │
 * │ Prevents:                                                                                │
 * │ Prevents module edges from depending on distant directory structure. Counts normalized   │
 * │ parent traversal across imports, exports and loaders, in tests as well.                  │
 * │                                                                                          │
 * │ Allowed:                                                                                 │
 * │   import '../money.ts';                                                                  │
 * │   import 'src/domain/money.ts';                                                          │
 * │                                                                                          │
 * │ Rejected:                                                                                │
 * │   import '../../domain/money.ts';                                                        │
 * ╰──────────────────────────────────────────────────────────────────────────────────────────╯
 */

import { posix } from 'node:path';

import { defineRule } from 'vite-plus/lint/plugins';

import { moduleEdges } from '../module-edges.ts';
import { landingSource, twentySource } from '../paths.ts';

function alias(filename: string): string {
  if (twentySource(filename)) return 'the "src/…" alias';

  if (landingSource(filename)) return 'the "#landing/…" alias';

  return 'a "#…" alias, declared under "imports" in the nearest package.json,';
}

export default defineRule({
  meta: { type: 'problem' },
  create(context) {
    return moduleEdges(context, ({ node, source = '' }) => {
      const path = posix.normalize(source.replaceAll('\\', '/'));

      if (/^\.\.\/\.\.(?:\/|$)/.test(path))
        context.report({
          node,
          message: `Import through ${alias(context.filename)} instead of climbing two or more folders.`
        });
    });
  }
});
