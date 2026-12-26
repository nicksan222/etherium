import { expect, test } from 'vite-plus/test';

import { lintRule } from '../test/lint-rule.ts';

const domain =
  'Import only src/domain files here, plus createHash from node:crypto; pass everything else in as a parameter.';

const client = (source: string, folders: string) =>
  `Move this code to ${folders} or to an integration test; ${source} is only used there.`;

test('domain files depend only on the domain and on createHash', async () => {
  const problems = await lintRule('layer-dependencies', {
    'apps/twenty/src/domain/allowed.ts': `import { createHash } from 'node:crypto';
import { money } from './money';
import type { Offer } from '../domain/offer';
import { vat } from 'src/domain/tax/vat';
export { createHash as digest } from 'node:crypto';
export * from './rounding';
export const lazy = () => import('./lazy');
export const local = (require: (name: string) => string) => require('anything');`,
    'apps/twenty/src/domain/tax/nested.ts': "import { money } from '../money';",
    'apps/twenty/src/domain/money.test.ts': `import { expect, test } from 'vite-plus/test';
import { money } from './money';`,
    'apps/twenty/src/commands/outside.ts': `import { randomUUID } from 'node:crypto';
import { defineObject } from 'twenty-sdk/define';
import { money } from 'src/domain/money';`,
    'apps/landing/src/domain/elsewhere.ts': "import { a } from 'anything';",

    'apps/twenty/src/domain/alias-escape.ts': "import { a } from 'src/domain/../commands/a';",
    'apps/twenty/src/domain/bare-crypto.ts': "import { createHash } from 'crypto';",
    'apps/twenty/src/domain/client.ts': "import { CoreApiClient } from 'twenty-client-sdk/core';",
    'apps/twenty/src/domain/computed.ts': 'export const lazy = (name: string) => import(name);',
    'apps/twenty/src/domain/constants.ts': "export { ID } from 'src/constants/identifiers';",
    'apps/twenty/src/domain/crypto-effect.ts': "import 'node:crypto';",
    'apps/twenty/src/domain/crypto-mixed.ts':
      "import { createHash, randomUUID } from 'node:crypto';",
    'apps/twenty/src/domain/crypto-namespace.ts': "import * as crypto from 'node:crypto';",
    'apps/twenty/src/domain/dynamic.ts': "export const lazy = () => import('../commands/a');",
    'apps/twenty/src/domain/integration.integration-test.ts':
      "import { CoreApiClient } from 'twenty-client-sdk/core';",
    'apps/twenty/src/domain/package.test.ts': "import { defineObject } from 'twenty-sdk/define';",
    'apps/twenty/src/domain/random.ts': "import { randomUUID } from 'node:crypto';",
    'apps/twenty/src/domain/re-export-all.ts': "export * from 'node:crypto';",
    'apps/twenty/src/domain/relative.ts': "import { a } from '../domain-events/a';",
    'apps/twenty/src/domain/renamed.ts': "import { randomUUID as createHash } from 'node:crypto';",
    'apps/twenty/src/domain/require.ts': "export const sdk = require('twenty-sdk');",
    'apps/twenty/src/domain/runner.ts': "import { test } from 'vite-plus/test';",
    'apps/twenty/src/domain/sdk.ts': "import { defineObject } from 'twenty-sdk/define';",
    'apps/twenty/src/domain/type-query.ts': "export type Sdk = typeof import('twenty-sdk/define');",
    'apps/twenty/src/domain/types.ts': "import type { Hash } from 'node:crypto';"
  });

  expect(problems).toEqual(
    [
      'alias-escape.ts',
      'bare-crypto.ts',
      'client.ts',
      'computed.ts',
      'constants.ts',
      'crypto-effect.ts',
      'crypto-mixed.ts',
      'crypto-namespace.ts',
      'dynamic.ts',
      'integration.integration-test.ts',
      'package.test.ts',
      'random.ts',
      're-export-all.ts',
      'relative.ts',
      'renamed.ts',
      'require.ts',
      'runner.ts',
      'sdk.ts',
      'type-query.ts',
      'types.ts'
    ].map((file) => `apps/twenty/src/domain/${file}: ${domain}`)
  );
});

test('Twenty clients stay in the folders that own remote access', async () => {
  const clients = `import { CoreApiClient } from 'twenty-client-sdk/core';
import { MetadataApiClient } from 'twenty-client-sdk/metadata';
import { RestApiClient } from 'twenty-client-sdk/rest';`;

  const problems = await lintRule('layer-dependencies', {
    'apps/twenty/src/repositories/offers.ts': clients,
    'apps/twenty/src/__tests__/server.ts': clients,
    'apps/twenty/src/commands/approve.integration-test.ts': clients,
    'apps/twenty/src/front-components/offer.tsx':
      "import { RestApiClient } from 'twenty-client-sdk/rest';",
    'apps/twenty/src/logic-functions/unrelated.ts':
      "import { a } from 'twenty-client-sdk-extras/core';",
    'apps/landing/src/components/a.ts': "import { a } from 'twenty-client-sdk/core';",
    'tooling/scripts/a.ts': "import { a } from 'twenty-client-sdk/core';",

    'apps/twenty/src/application-config.ts':
      "import { CoreApiClient } from 'twenty-client-sdk/core';",
    'apps/twenty/src/commands/approve.test.ts':
      "export const lazy = () => import('twenty-client-sdk/metadata');",
    'apps/twenty/src/commands/approve.ts': "export * from 'twenty-client-sdk/rest';",
    'apps/twenty/src/front-components/core.tsx':
      "import { CoreApiClient } from 'twenty-client-sdk/core';",
    'apps/twenty/src/logic-functions/core.ts':
      "import type { CoreApiClient } from 'twenty-client-sdk/core';",
    'apps/twenty/src/logic-functions/require.ts':
      "export const core = require('twenty-client-sdk/core');",
    'apps/twenty/src/repositories/bare.ts': "import { CoreApiClient } from 'twenty-client-sdk';",
    'apps/twenty/src/repositories/generate.ts': "export * from 'twenty-client-sdk/generate';"
  });

  const entry = (source: string) =>
    `Import twenty-client-sdk/core, /metadata or /rest; ${source} is not a client for the app.`;

  expect(problems).toEqual([
    `apps/twenty/src/application-config.ts: ${client('twenty-client-sdk/core', 'src/repositories')}`,
    `apps/twenty/src/commands/approve.test.ts: ${client('twenty-client-sdk/metadata', 'src/repositories')}`,
    `apps/twenty/src/commands/approve.ts: ${client('twenty-client-sdk/rest', 'src/repositories, src/front-components')}`,
    `apps/twenty/src/front-components/core.tsx: ${client('twenty-client-sdk/core', 'src/repositories')}`,
    `apps/twenty/src/logic-functions/core.ts: ${client('twenty-client-sdk/core', 'src/repositories')}`,
    `apps/twenty/src/logic-functions/require.ts: ${client('twenty-client-sdk/core', 'src/repositories')}`,
    `apps/twenty/src/repositories/bare.ts: ${entry('twenty-client-sdk')}`,
    `apps/twenty/src/repositories/generate.ts: ${entry('twenty-client-sdk/generate')}`
  ]);
});
