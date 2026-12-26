import ts from 'typescript';

import { locationOf } from './app-program.ts';
import type { AppProgram } from './app-program.ts';

/**
 * Node also finds packages of the root, which the server and the app's own CI job do not have.
 * `devDependencies` count as declared: `twenty app build` bundles every package, and refuses the
 * SDK under `dependencies`. Node modules need their `node:` prefix to be told from packages.
 */
export function undeclaredPackages({ nodes, aliases, declared }: AppProgram): string[] {
  return nodes
    .filter(isModuleSpecifier)
    .filter(({ text }) => !/^(?:\.|node:)/.test(text) && !aliases.some(matches(text)))
    .filter(({ text }) => !declared.has(packageName(text)))
    .map(
      (node) =>
        `${locationOf(node)}: \`${packageName(node.text)}\` is not in apps/twenty/package.json. ` +
        'Add it with `corepack yarn add` in apps/twenty, or write `node:` before a Node module.'
    );
}

/** The literal module name of an import, a re-export, an import type or a loader call. */
function isModuleSpecifier(node: ts.Node): node is ts.StringLiteralLike {
  if (!ts.isStringLiteralLike(node)) return false;

  const { parent } = node;

  return (
    ts.isImportDeclaration(parent) ||
    ts.isExportDeclaration(parent) ||
    ts.isExternalModuleReference(parent) ||
    (ts.isLiteralTypeNode(parent) && ts.isImportTypeNode(parent.parent)) ||
    (ts.isCallExpression(parent) && isLoader(parent.expression))
  );
}

function isLoader(callee: ts.Expression): boolean {
  return (
    callee.kind === ts.SyntaxKind.ImportKeyword ||
    (ts.isIdentifier(callee) && callee.text === 'require')
  );
}

/** Whether a tsconfig `paths` pattern, exact or ending in `*`, covers a module name. */
function matches(specifier: string): (pattern: string) => boolean {
  return (pattern) =>
    pattern.endsWith('*') ? specifier.startsWith(pattern.slice(0, -1)) : specifier === pattern;
}

function packageName(specifier: string): string {
  return specifier
    .split('/')
    .slice(0, specifier.startsWith('@') ? 2 : 1)
    .join('/');
}
