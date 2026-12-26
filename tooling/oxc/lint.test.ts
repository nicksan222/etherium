import { expect, test } from 'vite-plus/test';

import { lint } from './lint.ts';
import { lintFiles } from './plugin/test/lint-rule.ts';

const mocks = `import { vi } from 'vite-plus/test';

vi.mock('twenty-client-sdk/core');
vi.fn();
vi.spyOn(Math, 'random');
`;

test('tests that run on a Twenty server cannot mock it', async () => {
  const findings = await lintFiles(
    { overrides: lint.overrides },
    {
      'apps/twenty/src/__tests__/schema.integration-test.ts': mocks,
      'apps/twenty/src/__tests__/server.ts': "vi.doMock('./other');\n",
      'apps/twenty/src/objects/event.integration-test.ts': 'const { fn } = vi;\n',
      'apps/twenty/src/domain/price.test.ts': mocks,
      'apps/twenty/src/__tests__/wait.ts': 'vi.waitFor(() => true);\n'
    }
  );

  expect(findings.map((finding) => finding.split(':')[0])).toEqual([
    'apps/twenty/src/__tests__/schema.integration-test.ts',
    'apps/twenty/src/__tests__/schema.integration-test.ts',
    'apps/twenty/src/__tests__/schema.integration-test.ts',
    'apps/twenty/src/__tests__/server.ts',
    'apps/twenty/src/objects/event.integration-test.ts'
  ]);
});
