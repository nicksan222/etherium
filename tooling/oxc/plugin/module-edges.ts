import type { Context, ESTree, Visitor } from 'vite-plus/lint/plugins';

import { definition, stringLiteral } from './syntax.ts';

export type ModuleEdge = {
  node: ESTree.Node;
  /** The specifier, or undefined when a loader receives a value only known at run time. */
  source: string | undefined;
  /** True when the edge disappears once types are erased. */
  typeOnly: boolean;
  /** Exported names the edge reads; `*` for a namespace, a re-export of all or a loader. */
  names: string[];
};

export const exportedName = (node: ESTree.ModuleExportName) =>
  node.type === 'Identifier' ? node.name : node.value;

function importedName(specifier: ESTree.ImportDeclarationSpecifier): string {
  if (specifier.type === 'ImportNamespaceSpecifier') return '*';

  return specifier.type === 'ImportDefaultSpecifier' ? 'default' : exportedName(specifier.imported);
}

const everyType = (kinds: (string | undefined)[]) =>
  kinds.length > 0 && kinds.every((kind) => kind === 'type');

/** Visits every way a file can depend on another module: imports, re-exports and loaders. */
export function moduleEdges(context: Context, check: (edge: ModuleEdge) => void): Visitor {
  return {
    ImportDeclaration(node) {
      check({
        node,
        source: node.source.value,
        typeOnly:
          node.importKind === 'type' ||
          everyType(node.specifiers.map((item) => ('importKind' in item ? item.importKind : ''))),
        names: node.specifiers.map(importedName)
      });
    },
    ExportNamedDeclaration(node) {
      if (!node.source) return;

      check({
        node,
        source: node.source.value,
        typeOnly:
          node.exportKind === 'type' || everyType(node.specifiers.map((item) => item.exportKind)),
        names: node.specifiers.map((item) => exportedName(item.local))
      });
    },
    ExportAllDeclaration(node) {
      check({
        node,
        source: node.source.value,
        typeOnly: node.exportKind === 'type',
        names: ['*']
      });
    },
    ImportExpression(node) {
      check({ node, source: stringLiteral(node.source), typeOnly: false, names: ['*'] });
    },
    TSImportType(node) {
      check({ node, source: node.source.value, typeOnly: true, names: ['*'] });
    },
    TSImportEqualsDeclaration(node) {
      if (node.moduleReference.type !== 'TSExternalModuleReference') return;

      check({
        node,
        source: node.moduleReference.expression.value,
        typeOnly: node.importKind === 'type',
        names: ['*']
      });
    },
    CallExpression(node) {
      const { callee } = node;

      if (callee.type !== 'Identifier' || callee.name !== 'require') return;

      if (definition(context, callee)) return;

      check({ node, source: stringLiteral(node.arguments[0]), typeOnly: false, names: ['*'] });
    }
  };
}
