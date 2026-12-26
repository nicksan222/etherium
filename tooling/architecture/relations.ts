import ts from 'typescript';

import { locationOf } from './app-program.ts';
import type { AppProgram } from './app-program.ts';
import { identifierOf, propertyValue } from './identifiers.ts';

const targetField = 'relationTargetFieldMetadataUniversalIdentifier';

type Relation = { node: ts.Node; id: string; target: string };

/**
 * Twenty stores a relation as two fields that name each other, and refuses to install one alone.
 * That holds for each target of a MORPH_RELATION, which is a field of its own, and for a relation
 * to a standard object such as Person: the app also defines the field on that object.
 */
export function unpairedRelations({ nodes, checker }: AppProgram): string[] {
  const relations = nodes
    .filter(ts.isObjectLiteralExpression)
    .flatMap((node) => relationOf(node, checker) ?? []);

  return relations
    .filter((relation) => !relations.some((other) => oppositeSides(relation, other)))
    .map(
      ({ node, id, target }) =>
        `${locationOf(node)}: the relation field ${id} has no opposite side. Define the field ` +
        `${target} on the target object, with ${targetField} set to ${id}.`
    );
}

function oppositeSides(one: Relation, other: Relation): boolean {
  return one !== other && one.target === other.id && other.target === one.id;
}

/** Views name a target field too, to look across a relation; only the relation names an object. */
function relationOf(
  node: ts.ObjectLiteralExpression,
  checker: ts.TypeChecker
): Relation | undefined {
  const id = propertyValue(node, 'universalIdentifier');
  const target = propertyValue(node, targetField);
  const object = propertyValue(node, 'relationTargetObjectMetadataUniversalIdentifier');

  return id && target && object
    ? { node, id: identifierOf(id, checker), target: identifierOf(target, checker) }
    : undefined;
}
