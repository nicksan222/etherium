/**
 * ╭──────────────────────────────────────────────────────────────────────────────────────────╮
 * │ @file Reject type checks bypassed through unknown, any or never.                         │
 * │                                                                                          │
 * │ Prevents:                                                                                │
 * │ Prevents chained assertions from forcing a value into an incompatible type, which hides  │
 * │ the mismatch until run time. Tests are exempt; a single assertion remains allowed.       │
 * │                                                                                          │
 * │ Allowed:                                                                                 │
 * │   const value = input as string;                                                         │
 * │                                                                                          │
 * │ Rejected:                                                                                │
 * │   const value = input as unknown as string;                                              │
 * ╰──────────────────────────────────────────────────────────────────────────────────────────╯
 */

import { defineRule } from 'vite-plus/lint/plugins';
import type { ESTree } from 'vite-plus/lint/plugins';

import { productionSource } from '../paths.ts';

type Assertion = ESTree.TSAsExpression | ESTree.TSTypeAssertion;

/** Every type can be asserted to these, and these to every type. */
const bypasses = new Set(['TSUnknownKeyword', 'TSAnyKeyword', 'TSNeverKeyword']);

/** Skips the wrappers between two assertions that leave the asserted type as it is. */
function operand(node: ESTree.Node): ESTree.Node {
  return node.type === 'ParenthesizedExpression' ||
    node.type === 'TSNonNullExpression' ||
    node.type === 'TSSatisfiesExpression'
    ? operand(node.expression)
    : node;
}

export default defineRule({
  meta: { type: 'problem' },
  create(context) {
    if (!productionSource(context.filename)) return {};

    function check(node: Assertion) {
      const inner = operand(node.expression);

      if (inner.type !== 'TSAsExpression' && inner.type !== 'TSTypeAssertion') return;

      if (bypasses.has(inner.typeAnnotation.type))
        context.report({
          node,
          message:
            'Narrow the value with a type guard or correct its declared type instead of asserting it through unknown, any or never.'
        });
    }

    return { TSAsExpression: check, TSTypeAssertion: check };
  }
});
