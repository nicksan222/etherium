/**
 * ╭──────────────────────────────────────────────────────────────────────────────────────────╮
 * │ @file Keep the domain independent and the Twenty clients in the repositories.            │
 * │                                                                                          │
 * │ Prevents:                                                                                │
 * │ Domain files that depend on Twenty, on Node or on another folder, even for a type, and   │
 * │ remote access spread over the app. Domain tests may also import vite-plus/test.          │
 * │ Integration tests may use every client; front components may use the REST client.        │
 * │                                                                                          │
 * │ Allowed:                                                                                 │
 * │   import { createHash } from 'node:crypto';                    // src/domain             │
 * │   import { CoreApiClient } from 'twenty-client-sdk/core';      // src/repositories       │
 * │                                                                                          │
 * │ Rejected:                                                                                │
 * │   import { randomUUID } from 'node:crypto';                    // src/domain             │
 * │   import { CoreApiClient } from 'twenty-client-sdk/core';      // src/logic-functions    │
 * ╰──────────────────────────────────────────────────────────────────────────────────────────╯
 */

import { defineRule } from 'vite-plus/lint/plugins';

import { moduleEdges } from '../module-edges.ts';
import type { ModuleEdge } from '../module-edges.ts';
import { importedSource, integrationTestFile, sourceFolder, testFile } from '../paths.ts';

const clientFolders = new Map([
  ['twenty-client-sdk/core', ['repositories']],
  ['twenty-client-sdk/metadata', ['repositories']],
  ['twenty-client-sdk/rest', ['repositories', 'front-components']]
]);

function domainProblem(filename: string, { source, names }: ModuleEdge): string | undefined {
  const allowed =
    source !== undefined &&
    (/^domain(?:\/|$)/.test(importedSource(filename, source) ?? '') ||
      (source === 'node:crypto' && names.length > 0 && names.every((n) => n === 'createHash')) ||
      (source === 'vite-plus/test' && testFile(filename)));

  return allowed
    ? undefined
    : 'Import only src/domain files here, plus createHash from node:crypto; pass everything else in as a parameter.';
}

function clientProblem(filename: string, { source }: ModuleEdge): string | undefined {
  if (!source || !/^twenty-client-sdk(?:\/|$)/.test(source)) return undefined;

  const folders = clientFolders.get(source);

  if (!folders)
    return `Import twenty-client-sdk/core, /metadata or /rest; ${source} is not a client for the app.`;

  if (integrationTestFile(filename) || folders.includes(sourceFolder(filename) ?? ''))
    return undefined;

  const owners = folders.map((folder) => `src/${folder}`).join(', ');

  return `Move this code to ${owners} or to an integration test; ${source} is only used there.`;
}

export default defineRule({
  meta: { type: 'problem' },
  create(context) {
    const { filename } = context;
    const folder = sourceFolder(filename);

    if (folder === undefined) return {};

    const problem = folder === 'domain' ? domainProblem : clientProblem;

    return moduleEdges(context, (edge) => {
      const message = problem(filename, edge);

      if (message) context.report({ node: edge.node, message });
    });
  }
});
