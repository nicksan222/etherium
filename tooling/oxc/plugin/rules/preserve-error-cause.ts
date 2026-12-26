/**
 * ╭──────────────────────────────────────────────────────────────────────────────────────────╮
 * │ @file Retain the original cause when wrapping a caught error.                            │
 * │                                                                                          │
 * │ Prevents:                                                                                │
 * │ Prevents a new Error from losing the caught failure and its stack. Checks errors thrown  │
 * │ directly in a catch body and those that mention the caught binding; nested functions and │
 * │ unrelated validation failures are outside that scope.                                    │
 * │                                                                                          │
 * │ Allowed:                                                                                 │
 * │   try { run(); } catch (cause) { throw new Error('failed', { cause }); }                 │
 * │                                                                                          │
 * │ Rejected:                                                                                │
 * │   try { run(); } catch (cause) { throw new Error('failed'); }                            │
 * ╰──────────────────────────────────────────────────────────────────────────────────────────╯
 */

import { defineRule } from 'vite-plus/lint/plugins';
import type { Context, Definition, ESTree, Variable } from 'vite-plus/lint/plugins';

import { productionSource } from '../paths.ts';
import {
  binding,
  constantValue,
  definition,
  propertyValue,
  reference,
  unwrapped
} from '../syntax.ts';

type Construction = ESTree.NewExpression | ESTree.CallExpression;

/** Where each global error constructor takes its options, right after the message. */
const optionsPosition = new Map([
  ['Error', 1],
  ['EvalError', 1],
  ['RangeError', 1],
  ['ReferenceError', 1],
  ['SyntaxError', 1],
  ['TypeError', 1],
  ['URIError', 1],
  ['AggregateError', 2]
]);

const functions = new Set(['FunctionDeclaration', 'FunctionExpression', 'ArrowFunctionExpression']);

function nearestCatch(node: ESTree.Node | null): ESTree.CatchClause | undefined {
  if (!node || functions.has(node.type)) return undefined;

  return node.type === 'CatchClause' ? node : nearestCatch(node.parent);
}

const thrownDirectly = (node: Construction, clause: ESTree.CatchClause) =>
  node.parent.type === 'ThrowStatement' && node.parent.parent === clause.body;

const mentions = (node: Construction, caught: Variable) =>
  node.arguments.some(({ range: [start, end] }) =>
    caught.references.some(({ identifier: { range } }) => start <= range[0] && range[1] <= end)
  );

/** The expression a chain of constants stands for, so `const cause = error as Error` is `error`. */
function resolved(context: Context, expression: ESTree.Node, seen: Definition[] = []): ESTree.Node {
  const node = unwrapped(expression);
  const declared = definition(context, node);

  if (!declared || seen.includes(declared)) return node;

  const constant = constantValue(declared);

  return constant?.path.length === 0
    ? resolved(context, constant.value, [...seen, declared])
    : node;
}

/** True for an explicit cause, or when an `AggregateError` lists the caught error. */
function keeps(context: Context, node: Construction, caught: Variable, position: number) {
  const argument = (index: number) => {
    const value = node.arguments[index];

    return value && resolved(context, value);
  };

  const isCaught = (value: ESTree.Node | null | undefined) =>
    !!value && binding(context, resolved(context, value)) === caught;

  // Only `AggregateError` has an argument before the message.
  const listed = argument(position - 2);

  if (listed?.type === 'ArrayExpression' && listed.elements.some(isCaught)) return true;

  return isCaught(propertyValue(argument(position), 'cause'));
}

export default defineRule({
  meta: { type: 'problem' },
  create(context) {
    if (!productionSource(context.filename)) return {};

    function check(node: Construction) {
      const clause = nearestCatch(node.parent);
      const caught = clause?.param && binding(context, clause.param);

      if (!caught || !(thrownDirectly(node, clause) || mentions(node, caught))) return;

      const constructed = reference(context, node.callee);

      if (!constructed || constructed.module !== undefined) return;

      const position = optionsPosition.get(constructed.name);

      if (position && !keeps(context, node, caught, position))
        context.report({
          node,
          message:
            'Pass the caught error as the cause of the new one: `new Error(message, { cause })`.'
        });
    }

    return { NewExpression: check, CallExpression: check };
  }
});
