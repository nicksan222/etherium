/**
 * ╭──────────────────────────────────────────────────────────────────────────────────────────╮
 * │ @file Keep error handling independent of caught message text.                            │
 * │                                                                                          │
 * │ Prevents:                                                                                │
 * │ Prevents branches from depending on error wording, which changes without notice. Checks  │
 * │ text tests, comparisons, conditions and switches on the message of a caught error, also  │
 * │ through constants, destructuring, fallbacks and changes of case.                         │
 * │                                                                                          │
 * │ Allowed:                                                                                 │
 * │   try { run(); } catch (error) { if (error.code === 'BUSY') retry(); }                   │
 * │                                                                                          │
 * │ Rejected:                                                                                │
 * │   try { run(); } catch (error) { if (error.message.includes('busy')) retry(); }          │
 * ╰──────────────────────────────────────────────────────────────────────────────────────────╯
 */

import { defineRule } from 'vite-plus/lint/plugins';
import type { Context, Definition, ESTree } from 'vite-plus/lint/plugins';

import { productionSource } from '../paths.ts';
import { constantValue, definition, patternPath, staticName, unwrapped } from '../syntax.ts';

const equality = new Set(['===', '!==', '==', '!=']);

const textMethods = new Set(['includes', 'startsWith', 'endsWith', 'match', 'search', 'indexOf']);

const matchers = new Set(['test', 'exec', 'includes']);

/** Calls that only tidy a text, so testing their result still tests the wording. */
const normalisers = new Set(['toLowerCase', 'toUpperCase', 'trim']);

/** The members read from a caught error for each value an expression can take: `['message']`. */
function caughtPaths(
  context: Context,
  expression: ESTree.Node,
  seen: Definition[] = []
): string[][] {
  const node = unwrapped(expression);
  const follow = (next: ESTree.Node) => caughtPaths(context, next, seen);

  switch (node.type) {
    case 'ConditionalExpression':
      return [node.consequent, node.alternate].flatMap(follow);
    case 'LogicalExpression':
      return (node.operator === '&&' ? [node.right] : [node.left, node.right]).flatMap(follow);
    case 'CallExpression':
      return follow(node.callee)
        .filter((path) => normalisers.has(path.at(-1) ?? ''))
        .map((path) => path.slice(0, -1));
    case 'MemberExpression': {
      const name = staticName(node.property, node.computed);

      return name === undefined ? [] : follow(node.object).map((path) => [...path, name]);
    }
    default:
      return declaredPaths(context, definition(context, node), seen);
  }
}

/** Continues through the catch clause or the constant that declares a name. */
function declaredPaths(
  context: Context,
  declared: Definition | undefined,
  seen: Definition[]
): string[][] {
  if (!declared || seen.includes(declared)) return [];

  if (declared.node.type === 'CatchClause') {
    const path = declared.node.param && patternPath(declared.node.param, declared.name.name);

    return path ? [path] : [];
  }

  const constant = constantValue(declared);

  if (!constant) return [];

  return caughtPaths(context, constant.value, [...seen, declared]).map((path) => [
    ...path,
    ...constant.path
  ]);
}

export default defineRule({
  meta: { type: 'problem' },
  create(context) {
    if (!productionSource(context.filename)) return {};

    function check(...values: ESTree.Node[]) {
      for (const node of values)
        if (caughtPaths(context, node).some((path) => path.at(-1) === 'message'))
          context.report({
            node,
            message:
              'Branch on the class, code or kind of the caught error instead of its message, whose wording can change.'
          });
    }

    return {
      BinaryExpression(node) {
        if (equality.has(node.operator)) check(node.left, node.right);
      },
      CallExpression(node) {
        const callee = unwrapped(node.callee);

        if (callee.type !== 'MemberExpression') return;

        const method = staticName(callee.property, callee.computed) ?? '';

        if (textMethods.has(method)) check(callee.object);

        if (matchers.has(method)) check(...node.arguments);
      },
      ConditionalExpression: (node) => check(node.test),
      IfStatement: (node) => check(node.test),
      SwitchStatement: (node) => check(node.discriminant),
      WhileStatement: (node) => check(node.test)
    };
  }
});
