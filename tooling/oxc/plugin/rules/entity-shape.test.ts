import { expect, test } from 'vite-plus/test';

import { lintRule } from '../test/lint-rule.ts';
import { entityFactories } from './entity-shape.ts';

const sdk = (names: string) => `import { ${names} } from 'twenty-sdk/define';\n`;

const direct = (factory: string) =>
  `Write this entity as \`export default ${factory}({ … })\`, with the unaliased function from twenty-sdk/define: Twenty skips aliases and indirect exports.`;

const move = (factory: string, home: string) =>
  `Give each entity its own file: move this ${factory} call to src/${home}.`;

test('an entity file holds one entity of its folder, exported directly', async () => {
  expect(
    await lintRule('entity-shape', {
      'apps/twenty/src/application-config.ts': `${sdk('defineApplication')}export default defineApplication({});`,
      'apps/twenty/src/default-role.ts': `${sdk('defineApplicationRole')}export default defineApplicationRole({});`,
      'apps/twenty/src/front-components/card.tsx': `${sdk('defineFrontComponent')}const Card = () => <p />;\nexport default defineFrontComponent({ component: Card });`,
      'apps/twenty/src/front-components/shared/use-event.ts': 'export const useEvent = () => null;',
      'apps/twenty/src/logic-functions/health/check.ts': `${sdk('defineHealthCheck')}export default defineHealthCheck({});`,
      'apps/twenty/src/objects/event.ts': `${sdk('defineObject, FieldType')}export const type = FieldType.TEXT;\nexport default defineObject({ type });`,
      'apps/twenty/src/objects/event.test.ts': `${sdk('defineField')}defineField({});`,
      'apps/twenty/src/__tests__/objects.ts': `${sdk('defineObject')}const x = defineObject({});`,
      'apps/twenty/src/domain/own.ts':
        "import { defineEmails } from './emails';\nconst defineObject = () => 1;\ndefineObject();\ndefineEmails();",
      'apps/twenty/src/repositories/kinds.ts':
        "import type { defineObject } from 'twenty-sdk/define';\nexport type Factory = typeof defineObject;",
      'apps/twenty/src/workflows/remind-guests/send-email.code.ts':
        'export const main = async () => ({});',
      'packages/shapes/src/objects/event.ts': `${sdk('defineObject')}const x = defineObject({});`
    })
  ).toEqual([]);
});

test('Twenty would silently skip an entity written in any other form', async () => {
  const files = {
    'aliased-import': `${sdk('defineObject as entity')}export default entity({});`,
    asserted: `${sdk('defineObject')}export default defineObject({}) as object;`,
    empty: 'export {};',
    indirect: `${sdk('defineObject')}const x = defineObject({}); export default x;`,
    lookalike: "import { defineObject } from './define';\nexport default defineObject({});",
    'local-alias': `${sdk('defineField')}const defineObject = defineField;\nexport default defineObject({});`,
    named: `${sdk('defineObject')}export const event = defineObject({});`,
    namespace: "import * as sdk from 'twenty-sdk/define';\nexport default sdk.defineObject({});",
    'variable-config': `${sdk('defineObject')}const config = {};\nexport default defineObject(config);`
  };

  expect(
    await lintRule(
      'entity-shape',
      Object.fromEntries(
        Object.entries(files).map(([name, source]) => [
          `apps/twenty/src/objects/${name}.ts`,
          source
        ])
      )
    )
  ).toEqual(
    [
      ...Object.keys(files).map(
        (name) => `apps/twenty/src/objects/${name}.ts: ${direct('defineObject')}`
      ),
      `apps/twenty/src/objects/local-alias.ts: ${move('defineField', 'fields/')}`
    ].toSorted()
  );
});

test('every other entity moves to the file and folder made for it', async () => {
  expect(
    await lintRule('entity-shape', {
      'apps/twenty/src/application-config.ts': `${sdk('defineApplication, defineApplicationRole')}export const role = defineApplicationRole({});\nexport default defineApplication({});`,
      'apps/twenty/src/commands/aliased.ts': `${sdk('defineObject as entity')}const again = entity;\nagain({});`,
      'apps/twenty/src/domain/namespace.ts':
        "import * as sdk from 'twenty-sdk/define';\nsdk['defineView']({});",
      'apps/twenty/src/environment.ts': `${sdk('defineApplication')}defineApplication({});`,
      'apps/twenty/src/front-components/shared/card.tsx': `${sdk('defineFrontComponent')}export default defineFrontComponent({});`,
      'apps/twenty/src/objects/mixed.ts': `${sdk('defineObject, defineField')}const field = defineField({});\nexport default defineObject({ fields: [field] });`,
      'apps/twenty/src/objects/pair.ts': `${sdk('defineObject')}export const first = defineObject({});\nexport default defineObject({});`,
      'apps/twenty/src/objects/wrong.ts': `${sdk('defineField')}export default defineField({});`,
      'apps/twenty/src/domain/homeless.ts': `${sdk('defineEvent')}export default defineEvent({});`
    })
  ).toEqual([
    `apps/twenty/src/application-config.ts: ${move('defineApplicationRole', 'default-role.ts')}`,
    `apps/twenty/src/commands/aliased.ts: ${move('defineObject', 'objects/')}`,
    'apps/twenty/src/domain/homeless.ts: Add a folder for defineEvent to tooling/oxc/plugin/entity-folders.ts and to the entryPoints in tooling/fallow.jsonc, then move this call to its own file there.',
    `apps/twenty/src/domain/namespace.ts: ${move('defineView', 'views/')}`,
    `apps/twenty/src/environment.ts: ${move('defineApplication', 'application-config.ts')}`,
    `apps/twenty/src/front-components/shared/card.tsx: ${move('defineFrontComponent', 'front-components/')}`,
    `apps/twenty/src/objects/mixed.ts: ${move('defineField', 'fields/')}`,
    `apps/twenty/src/objects/pair.ts: ${move('defineObject', 'objects/')}`,
    `apps/twenty/src/objects/wrong.ts: ${move('defineField', 'fields/')}`,
    `apps/twenty/src/objects/wrong.ts: ${direct('defineObject')}`
  ]);
});

test('the folder decides the functions, also for Windows paths', () => {
  expect(entityFactories('C:\\repo\\apps\\twenty\\src\\objects\\event.ts')).toEqual([
    'defineObject'
  ]);

  expect(entityFactories('C:\\repo\\apps\\twenty\\src\\default-role.ts')).toEqual([
    'defineApplicationRole'
  ]);

  expect(entityFactories('C:\\repo\\apps\\twenty\\src\\domain\\money.ts')).toEqual([]);
  expect(entityFactories('C:\\repo\\apps\\twenty\\src\\objects\\event.code.ts')).toHaveLength(1);
  expect(entityFactories('C:\\repo\\apps\\twenty\\src\\constructor\\money.ts')).toEqual([]);
});
