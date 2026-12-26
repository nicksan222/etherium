/**
 * ╭──────────────────────────────────────────────────────────────────────────────────────────╮
 * │ @file Require every lint exception to name its rule and its reason.                      │
 * │                                                                                          │
 * │ Prevents:                                                                                │
 * │ Exceptions nobody can judge later, such as a public route that never says why it is public. │
 * │ Oxlint itself reports exceptions that no longer silence anything.                        │
 * │                                                                                          │
 * │ Allowed:                                                                                 │
 * │   // oxlint-disable-next-line events/authenticated-routes -- Guests answer without an account. │
 * │                                                                                          │
 * │ Rejected:                                                                                │
 * │   // oxlint-disable-next-line events/authenticated-routes                                │
 * │   // oxlint-disable-next-line -- Guests answer without an account.                       │
 * ╰──────────────────────────────────────────────────────────────────────────────────────────╯
 */

import { defineRule } from 'vite-plus/lint/plugins';

const exception = /^\s*(?:oxlint|eslint)-disable(?:-next-line|-line)?(?:\s|$)/;

const explained = /^\s*\S+\s+(?!--)\S.*?\s--\s+\S/s;

export default defineRule({
  meta: { type: 'problem' },
  create: (context) => ({
    Program() {
      for (const node of context.sourceCode.getAllComments()) {
        if (exception.test(node.value) && !explained.test(node.value))
          context.report({
            node,
            message:
              'Name the rule and say why this line is an exception: oxlint-disable-next-line <rule> -- <reason>.'
          });
      }
    }
  })
});
