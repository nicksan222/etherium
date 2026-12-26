import ts from 'typescript';

import { locationOf } from './app-program.ts';
import type { AppProgram } from './app-program.ts';

const uuid = /^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/i;

/**
 * A UUID may be written once in the whole app, as a reference too: a second copy is either two
 * entities with one identity or an identifier that must become a shared constant.
 */
export function repeatedIdentifiers({ nodes }: AppProgram): string[] {
  const literals = nodes.filter(ts.isStringLiteralLike).filter(({ text }) => uuid.test(text));

  return repeated(literals, ({ text }) => text.toLowerCase()).map(
    ([id, copies]) =>
      `${copies.map(locationOf).join(', ')}: the UUID ${id} is written ${copies.length} times. ` +
      'Give each entity its own UUID; to refer to an entity, import its constant from src/constants.'
  );
}

/** Entities that take one identity from the same constant, as a copied file does. */
export function sharedIdentifiers({ nodes, checker }: AppProgram): string[] {
  const identities = nodes
    .filter(isEntity)
    .flatMap((entity) => propertyValue(entity, 'universalIdentifier') ?? [])
    .filter((value) => !ts.isStringLiteralLike(value));

  return repeated(identities, (value) => identifierOf(value, checker)).map(
    ([id, entities]) =>
      `${entities.map(locationOf).join(', ')}: ${entities.length} entities have the identifier ` +
      `${id}. Give each entity its own constant, with its own UUID.`
  );
}

function repeated<T>(items: T[], keyOf: (item: T) => string): [string, T[]][] {
  return [...Map.groupBy(items, keyOf)].filter(([, group]) => group.length > 1);
}

/**
 * The argument of a `defineX`, or an item of a list inside one, such as a field of an object.
 * An object under a single key, such as `settingsFrontComponent`, points to another entity.
 */
function isEntity(node: ts.Node): node is ts.ObjectLiteralExpression {
  if (!ts.isObjectLiteralExpression(node)) return false;

  const { parent } = node;

  if (ts.isArrayLiteralExpression(parent))
    return ts.isPropertyAssignment(parent.parent) && isEntity(parent.parent.parent);

  return ts.isCallExpression(parent) && /^define[A-Z]/.test(parent.expression.getText());
}

/** Shorthand is left out: events/stable-identifiers rejects it for identifiers. */
export function propertyValue(
  node: ts.ObjectLiteralExpression,
  name: string
): ts.Expression | undefined {
  return node.properties
    .filter(ts.isPropertyAssignment)
    .find((property) => property.name.getText() === name)?.initializer;
}

/** The UUID behind a value, or its source text when it comes from outside the app. */
export function identifierOf(value: ts.Expression, checker: ts.TypeChecker): string {
  const type = checker.getTypeAtLocation(value);

  return type.isStringLiteral() ? type.value : value.getText();
}
