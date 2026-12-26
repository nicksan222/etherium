/**
 * ╭──────────────────────────────────────────────────────────────────────────────────────────╮
 * │ @file Write every universal identifier down, so an entity stays itself across releases.  │
 * │                                                                                          │
 * │ Prevents:                                                                                │
 * │ Identifiers that are generated, computed or passed around. Twenty matches entities by    │
 * │ identifier: when one changes, the entity and its data are deleted and created again.     │
 * │ Keys that point to another entity may also name one of Twenty's standard or system ones. │
 * │ Tests are exempt.                                                                        │
 * │                                                                                          │
 * │ Allowed:                                                                                 │
 * │   universalIdentifier: '5d5c6392-b27f-4403-bbf8-57d601fd0bfd'                            │
 * │   universalIdentifier: EVENT_UNIVERSAL_IDENTIFIER // from src/constants                  │
 * │   objectUniversalIdentifier: STANDARD_OBJECT.person.universalIdentifier                  │
 * │                                                                                          │
 * │ Rejected:                                                                                │
 * │   universalIdentifier: randomUUID()                                                      │
 * │   universalIdentifier: 'evento-1'                                                        │
 * │   universalIdentifier: 'c232ab00-9414-11ec-b3c8-9f6bdeced846' // UUID v1                 │
 * ╰──────────────────────────────────────────────────────────────────────────────────────────╯
 */

import type { Context, Definition, ESTree } from 'vite-plus/lint/plugins';
import { defineRule } from 'vite-plus/lint/plugins';

import { importedSource, sourceFolder, testFile, twentySource } from '../paths.ts';
import type { Reference } from '../syntax.ts';
import { definition, exportedName, reference, staticName, unwrapped } from '../syntax.ts';

const uuidV4 = /^[\da-f]{8}-[\da-f]{4}-4[\da-f]{3}-[89ab][\da-f]{3}-[\da-f]{12}$/i;

const identifierKey = /^universalIdentifier$|UniversalIdentifiers?$/;

const constantName = /^(?:\*\.)?\w*UNIVERSAL_IDENTIFIER$/;

/** Exports of the SDK that list the identifiers of Twenty's own entities, not all of them v4. */
const standardName =
  /^(?:\*\.)?(?:STANDARD_(?:OBJECT|PAGE_LAYOUT)(?:_UNIVERSAL_IDENTIFIERS)?|SystemPermissionFlag)\./;

const messages = {
  own: 'Write a UUID v4 literal here, or import a *_UNIVERSAL_IDENTIFIER constant from src/constants.',
  reference:
    'Point to a UUID v4 literal, a *_UNIVERSAL_IDENTIFIER constant from src/constants, or what ' +
    'twenty-sdk/define offers: STANDARD_OBJECT for standard entities, ' +
    'getFieldUniversalIdentifier({ … }) for system fields.',
  constant: 'Declare this constant as a UUID v4 literal: the identifier must stay the same forever.'
};

const isUuid = (node: ESTree.Node | null) =>
  node?.type === 'Literal' && typeof node.value === 'string' && uuidV4.test(node.value);

const constantsModule = (context: Context, source: string) =>
  /^constants(?:\/|$)/.test(importedSource(context.filename, source) ?? '');

/** The export a name or member reads straight from an import, without a local alias between. */
function importedExport(context: Context, value: ESTree.Node): Reference | undefined {
  let root = unwrapped(value);

  while (root.type === 'MemberExpression') root = unwrapped(root.object);

  return definition(context, root)?.type === 'ImportBinding'
    ? reference(context, value)
    : undefined;
}

function isConstant(context: Context, value: ESTree.Node): boolean {
  const { module, name = '' } = importedExport(context, value) ?? {};

  return module !== undefined && constantName.test(name) && constantsModule(context, module);
}

function isStandard(context: Context, value: ESTree.Node): boolean {
  const { module, name = '' } = importedExport(context, value) ?? {};

  return module === 'twenty-sdk/define' && standardName.test(name);
}

/**
 * A call to an SDK function that derives the identifier Twenty gives a system entity, such as the
 * `createdAt` field of an object. The identifiers it starts from are checked like any other.
 */
function isDerived(context: Context, value: ESTree.Node): boolean {
  if (value.type !== 'CallExpression') return false;

  const { module, name = '' } = importedExport(context, value.callee) ?? {};
  const [options] = value.arguments;

  return (
    module === 'twenty-sdk/define' &&
    /^(?:\*\.)?get\w*UniversalIdentifier$/.test(name) &&
    options?.type === 'ObjectExpression' &&
    options.properties.every(
      (option) =>
        option.type === 'Property' &&
        (option.value.type === 'Literal' ||
          identifierKey.test(staticName(option.key, option.computed) ?? ''))
    )
  );
}

/** An explicit null or, in a GraphQL query, a selection or a filter instead of an identifier. */
const holdsNoIdentifier = (node: ESTree.Node) =>
  node.type === 'ObjectExpression' || (node.type === 'Literal' && typeof node.value !== 'string');

/** Checks one property, where a plural key such as `fieldUniversalIdentifiers` holds a list. */
function propertyMessage(context: Context, property: ESTree.ObjectProperty): string | undefined {
  const { value } = property;
  const key = staticName(property.key, property.computed) ?? '';

  if (!identifierKey.test(key) || holdsNoIdentifier(value)) return undefined;

  const stable = (node: ESTree.Node) => isUuid(node) || isConstant(context, node);

  if (key === 'universalIdentifier') return stable(value) ? undefined : messages.own;

  const list = value.type === 'ArrayExpression' ? value.elements : [value];

  const pointsAtOne = (node: ESTree.Node) =>
    stable(node) || isStandard(context, node) || isDerived(context, node);

  return list.every((node) => node && pointsAtOne(node)) ? undefined : messages.reference;
}

function isStableDeclaration(context: Context, { node, name, parent }: Definition): boolean {
  if (node.type === 'VariableDeclarator')
    return parent?.type === 'VariableDeclaration' && parent.kind === 'const' && isUuid(node.init);

  return isConstant(context, name);
}

export default defineRule({
  meta: { type: 'problem' },
  create(context) {
    if (twentySource(context.filename) === undefined || testFile(context.filename)) return {};

    const checkProperties = (node: ESTree.ObjectExpression) => {
      for (const property of node.properties) {
        const message = property.type === 'Property' && propertyMessage(context, property);

        if (message) context.report({ node: property, message });
      }
    };

    if (sourceFolder(context.filename) !== 'constants')
      return { ObjectExpression: checkProperties };

    const report = (node: ESTree.Node) => context.report({ node, message: messages.constant });

    return {
      ObjectExpression: checkProperties,
      Program() {
        const variables = context.sourceCode.scopeManager.scopes.flatMap(
          (scope) => scope.variables
        );

        for (const declared of variables.flatMap((variable) => variable.defs))
          if (constantName.test(declared.name.name) && !isStableDeclaration(context, declared))
            report(declared.name);
      },
      ExportSpecifier(node) {
        const { parent } = node;
        const source = parent.type === 'ExportNamedDeclaration' ? parent.source?.value : undefined;
        const exported = exportedName(node.exported);

        if (!constantName.test(exported)) return;

        if (
          !constantName.test(exportedName(node.local)) ||
          (source && !constantsModule(context, source))
        )
          report(node);
      }
    };
  }
});
