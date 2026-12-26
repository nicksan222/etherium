/**
 * ╭──────────────────────────────────────────────────────────────────────────────────────────╮
 * │ @file Replace silent guards and manual failures in tests with assertions.                │
 * │                                                                                          │
 * │ Prevents:                                                                                │
 * │ An `if` directly in a test callback whose only statement returns, so the test passes     │
 * │ without checking anything, or throws a plain Error instead of an assertion. Helpers,     │
 * │ nested callbacks and branches that do more than fail are left alone.                     │
 * │                                                                                          │
 * │ Allowed:                                                                                 │
 * │   test('has a value', () => { expect(value).toBeDefined(); });                           │
 * │                                                                                          │
 * │ Rejected:                                                                                │
 * │   test('has a value', () => { if (!value) return; });                                    │
 * │   test('has a value', () => { if (!value) throw new Error('missing'); });                │
 * ╰──────────────────────────────────────────────────────────────────────────────────────────╯
 */

import { defineRule } from 'vite-plus/lint/plugins';
import type { Context, ESTree } from 'vite-plus/lint/plugins';

import { testFile } from '../paths.ts';
import { constantValue, definition, reference, staticName, unwrapped } from '../syntax.ts';
import { testRunner } from '../test-runners.ts';

const message =
  'Assert the condition with expect, or with expect.assert to narrow its type: ' +
  'a guard hides from the report what the test needed.';

const modifier = /^(?:concurrent|each|extend|fails|for|only|runIf|sequential|skip|skipIf|todo)$/;

const functions = new Set(['ArrowFunctionExpression', 'FunctionExpression', 'FunctionDeclaration']);

/** Peels calls and modifiers, `test.each(…)` or `test.extend(…).only`, down to `test`. */
function modified(node: ESTree.Node): ESTree.Node | undefined {
  if (node.type === 'CallExpression') return node.callee;

  if (node.type === 'TaggedTemplateExpression') return node.tag;

  if (node.type !== 'MemberExpression') return undefined;

  return modifier.test(staticName(node.property, node.computed) ?? '') ? node.object : undefined;
}

/** The expression a `const` gives a name to, such as `test.extend(…)`. */
function namedExpression(context: Context, node: ESTree.Node): ESTree.Node | undefined {
  const declared = definition(context, node);
  const constant = declared && constantValue(declared);

  return constant?.path.length === 0 ? constant.value : undefined;
}

function registersTest(
  context: Context,
  expression: ESTree.Node,
  seen = new Set<ESTree.Node>()
): boolean {
  const node = unwrapped(expression);

  if (seen.has(node)) return false;

  seen.add(node);

  const found = reference(context, node);

  if (found?.module && /^(?:\*\.)?(?:test|it)$/.test(found.name)) return testRunner(found.module);

  const next = modified(node) ?? namedExpression(context, node);

  return next !== undefined && registersTest(context, next, seen);
}

/** `test.extend('name', callback)` builds a fixture; only the test it returns registers tests. */
function buildsFixture(callee: ESTree.Node): boolean {
  return (
    callee.type === 'MemberExpression' && staticName(callee.property, callee.computed) === 'extend'
  );
}

function inTestCallback(context: Context, statement: ESTree.Node): boolean {
  let callback = statement.parent;

  while (callback && !functions.has(callback.type)) callback = callback.parent;

  const call = callback?.parent;

  return (
    call?.type === 'CallExpression' &&
    call.arguments.some((argument) => argument === callback) &&
    !buildsFixture(call.callee) &&
    registersTest(context, call.callee)
  );
}

/** Whether a statement is all that an `if` without `else` does. */
function guards(statement: ESTree.Node): boolean {
  const { parent } = statement;

  if (parent?.type === 'BlockStatement') return parent.body.length === 1 && guards(parent);

  return parent?.type === 'IfStatement' && !parent.alternate;
}

function plainError(context: Context, node: ESTree.Node): boolean {
  if (node.type !== 'NewExpression' && node.type !== 'CallExpression') return false;

  const thrown = reference(context, node.callee);

  return thrown?.module === undefined && thrown?.name === 'Error';
}

export default defineRule({
  meta: { type: 'problem' },
  create(context) {
    if (!testFile(context.filename)) return {};

    const check = (node: ESTree.Node) => {
      if (guards(node) && inTestCallback(context, node)) context.report({ node, message });
    };

    return {
      ReturnStatement(node) {
        if (!node.argument) check(node);
      },
      ThrowStatement(node) {
        if (plainError(context, node.argument)) check(node);
      }
    };
  }
});
