/** Reads names, literals and lexical bindings out of the syntax tree oxlint hands to a rule. */
import type { Context, Definition, ESTree, Variable } from 'vite-plus/lint/plugins';

/** The value of a string literal or of a template literal without expressions. */
export function stringLiteral(node: ESTree.Node | null | undefined): string | undefined {
  if (node?.type === 'Literal') return typeof node.value === 'string' ? node.value : undefined;

  return node?.type === 'TemplateLiteral' && node.expressions.length === 0
    ? (node.quasis[0]?.value.cooked ?? undefined)
    : undefined;
}

/** The name a member access or an object key resolves to without running the code. */
export function staticName(key: ESTree.Node, computed: boolean): string | undefined {
  return !computed && key.type === 'Identifier' ? key.name : stringLiteral(key);
}

/** Type assertions and grouping keep the value they wrap. */
export function unwrapped(node: ESTree.Node): ESTree.Node {
  switch (node.type) {
    case 'TSAsExpression':
    case 'TSSatisfiesExpression':
    case 'TSNonNullExpression':
    case 'TSTypeAssertion':
    case 'TSInstantiationExpression':
    case 'ParenthesizedExpression':
    case 'ChainExpression':
      return unwrapped(node.expression);
    default:
      return node;
  }
}

/** The variable an identifier refers to; undefined for a global nobody declares. */
export function binding(context: Context, node: ESTree.Node): Variable | undefined {
  if (node.type !== 'Identifier') return undefined;

  for (let scope = context.sourceCode.getScope(node); ; scope = scope.upper) {
    const variable = scope.set.get(node.name);

    if (variable) return variable;

    if (!scope.upper) return undefined;
  }
}

/** The first declaration of an identifier in this file. */
export function definition(context: Context, node: ESTree.Node): Definition | undefined {
  return binding(context, node)?.defs[0];
}

/** The last value an object literal gives a property; undefined when a spread may replace it. */
export function propertyValue(
  node: ESTree.Node | null | undefined,
  name: string
): ESTree.Node | undefined {
  if (node?.type !== 'ObjectExpression') return undefined;

  for (const property of node.properties.toReversed()) {
    if (property.type === 'SpreadElement') return undefined;

    const key = staticName(property.key, property.computed);

    if (key === undefined) return undefined;

    if (key === name) return property.value;
  }

  return undefined;
}

export type Reference = {
  /** The module the value is imported from; undefined for a global. */
  module: string | undefined;
  /** The exported name and the members read from it: `default`, `crypto.randomUUID`, `*.join`. */
  name: string;
};

const globalObjects = new Set(['globalThis', 'global', 'window', 'self']);

/**
 * Follows imports, `const` aliases, destructuring and member access to the global or the export
 * an expression names. A local declaration that only shares the name resolves to undefined.
 */
export function reference(
  context: Context,
  expression: ESTree.Node,
  seen = new Set<ESTree.Node>()
): Reference | undefined {
  const node = unwrapped(expression);

  if (seen.has(node)) return undefined;

  seen.add(node);

  if (node.type === 'MemberExpression') {
    const name = staticName(node.property, node.computed);

    return member(reference(context, node.object, seen), name);
  }

  if (node.type === 'MetaProperty')
    return { module: undefined, name: `${node.meta.name}.${node.property.name}` };

  if (node.type !== 'Identifier') return undefined;

  const declared = definition(context, node);

  if (!declared) return { module: undefined, name: node.name };

  return importedReference(declared) ?? aliasReference(context, declared, seen);
}

/** The member a name reads from what an expression refers to. */
export function member(
  base: Reference | undefined,
  name: string | undefined
): Reference | undefined {
  if (!base || name === undefined) return undefined;

  return base.module === undefined && globalObjects.has(base.name)
    ? { module: undefined, name }
    : { module: base.module, name: `${base.name}.${name}` };
}

export const exportedName = (node: ESTree.ModuleExportName) =>
  node.type === 'Identifier' ? node.name : node.value;

function importedReference({ node, parent }: Definition): Reference | undefined {
  if (parent?.type !== 'ImportDeclaration') return undefined;

  const module = parent.source.value;

  if (node.type === 'ImportNamespaceSpecifier') return { module, name: '*' };

  if (node.type === 'ImportDefaultSpecifier') return { module, name: 'default' };

  if (node.type !== 'ImportSpecifier') return undefined;

  return {
    module,
    name: exportedName(node.imported)
  };
}

function aliasReference(
  context: Context,
  declared: Definition,
  seen: Set<ESTree.Node>
): Reference | undefined {
  const constant = constantValue(declared);

  return constant?.path.reduce<Reference | undefined>(
    member,
    reference(context, constant.value, seen)
  );
}

/** The initializer of a `const` and the members its pattern reads to reach the declared name. */
export function constantValue({
  node,
  parent,
  name
}: Definition): { value: ESTree.Node; path: string[] } | undefined {
  if (node.type !== 'VariableDeclarator' || !node.init) return undefined;

  if (parent?.type !== 'VariableDeclaration' || parent.kind !== 'const') return undefined;

  const path = patternPath(node.id, name.name);

  return path && { value: node.init, path };
}

/** The members a destructuring pattern reads to reach a local name. */
export function patternPath(pattern: ESTree.Node, local: string): string[] | undefined {
  if (pattern.type === 'Identifier') return pattern.name === local ? [] : undefined;

  if (pattern.type === 'AssignmentPattern') return patternPath(pattern.left, local);

  if (pattern.type !== 'ObjectPattern') return undefined;

  for (const property of pattern.properties) {
    if (property.type === 'RestElement') continue;

    const key = staticName(property.key, property.computed);
    const rest = patternPath(property.value, local);

    if (key !== undefined && rest) return [key, ...rest];
  }

  return undefined;
}
