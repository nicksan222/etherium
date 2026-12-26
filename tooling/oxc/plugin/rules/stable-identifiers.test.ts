import { expect, test } from 'vite-plus/test';

import { lintRule } from '../test/lint-rule.ts';

const uuid = "'5d5c6392-b27f-4403-bbf8-57d601fd0bfd'";

const uuidV1 = "'c232ab00-9414-11ec-b3c8-9f6bdeced846'";

const constant =
  "import { EVENT_UNIVERSAL_IDENTIFIER } from 'src/constants/universal-identifiers';\n";

const own =
  'Write a UUID v4 literal here, or import a *_UNIVERSAL_IDENTIFIER constant from src/constants.';

const referenced =
  'Point to a UUID v4 literal, a *_UNIVERSAL_IDENTIFIER constant from src/constants, or what twenty-sdk/define offers: STANDARD_OBJECT for standard entities, getFieldUniversalIdentifier({ … }) for system fields.';

const declared =
  'Declare this constant as a UUID v4 literal: the identifier must stay the same forever.';

/** Lints one object file per case and returns the message of each rejected case. */
async function findings(cases: Record<string, string>): Promise<Record<string, string>> {
  const results = await lintRule(
    'stable-identifiers',
    Object.fromEntries(
      Object.entries(cases).map(([name, source]) => [`apps/twenty/src/objects/${name}.ts`, source])
    )
  );

  return Object.fromEntries(
    results.map((result) => result.replace('apps/twenty/src/objects/', '').split('.ts: '))
  );
}

const everyCase = (cases: Record<string, string>, message: string) =>
  Object.fromEntries(Object.keys(cases).map((name) => [name, message]));

test('identifiers are literals, app constants or, in references, standard ones', async () => {
  expect(
    await findings({
      literal: `export default { universalIdentifier: ${uuid}, name: 'evento-1' };`,
      constant: `${constant}export default { universalIdentifier: EVENT_UNIVERSAL_IDENTIFIER };`,
      relative:
        "import { A_UNIVERSAL_IDENTIFIER as id } from '../constants/ids';\nexport default { universalIdentifier: id };",
      index:
        "import { A_UNIVERSAL_IDENTIFIER } from '../constants';\nexport default { universalIdentifier: A_UNIVERSAL_IDENTIFIER };",
      namespace:
        "import * as ids from 'src/constants/ids';\nexport default { universalIdentifier: ids.A_UNIVERSAL_IDENTIFIER };",
      nested: `${constant}export default { tabs: [{ widgets: [{ universalIdentifier: ${uuid}, configuration: { frontComponentUniversalIdentifier: EVENT_UNIVERSAL_IDENTIFIER } }] }] };`,
      standard:
        "import { STANDARD_OBJECT as standard, STANDARD_PAGE_LAYOUT_UNIVERSAL_IDENTIFIERS } from 'twenty-sdk/define';\nexport default { objectUniversalIdentifier: standard.person.fields['name'].universalIdentifier, pageLayoutUniversalIdentifier: STANDARD_PAGE_LAYOUT_UNIVERSAL_IDENTIFIERS.personRecordPage.universalIdentifier };",
      list: `${constant}import { SystemPermissionFlag } from 'twenty-sdk/define';\nexport default { permissionFlagUniversalIdentifiers: [SystemPermissionFlag.VIEWS, EVENT_UNIVERSAL_IDENTIFIER, ${uuid}] };`,
      derived: `${constant}import { getFieldUniversalIdentifier } from 'twenty-sdk/define';\nexport default { fieldMetadataUniversalIdentifier: getFieldUniversalIdentifier({ applicationUniversalIdentifier: ${uuid}, objectUniversalIdentifier: EVENT_UNIVERSAL_IDENTIFIER, name: 'createdAt' }) };`,
      none: 'export default { imageIdentifierFieldMetadataUniversalIdentifier: null };',
      query:
        'export const query = (eq: string) => ({ objects: { __args: { filter: { universalIdentifier: { eq } } }, universalIdentifier: true } });',
      reader:
        'export const read = ({ universalIdentifier }: { universalIdentifier: string }) => universalIdentifier;'
    })
  ).toEqual({});
});

test('an own identifier is never generated, local or malformed', async () => {
  const cases = {
    generated: 'export default { universalIdentifier: crypto.randomUUID() };',
    imported:
      "import { randomUUID } from 'node:crypto';\nexport default { universalIdentifier: randomUUID() };",
    text: "export default { universalIdentifier: 'evento-1' };",
    'uuid-v1': `export default { universalIdentifier: ${uuidV1} };`,
    'invalid-variant':
      "export default { universalIdentifier: '5d5c6392-b27f-4403-cbf8-57d601fd0bfd' };",
    'too-long': "export default { universalIdentifier: '5d5c6392-b27f-4403-bbf8-57d601fd0bfd0' };",
    padded: "export default { universalIdentifier: ' 5d5c6392-b27f-4403-bbf8-57d601fd0bfd' };",
    template: 'export default { universalIdentifier: `5d5c6392-b27f-4403-bbf8-57d601fd0bfd` };',
    local: `const id = ${uuid};\nexport default { universalIdentifier: id };`,
    'local-alias': `${constant}const id = EVENT_UNIVERSAL_IDENTIFIER;\nexport default { universalIdentifier: id };`,
    shadowed: `${constant}export const make = (EVENT_UNIVERSAL_IDENTIFIER: string) => ({ universalIdentifier: EVENT_UNIVERSAL_IDENTIFIER });`,
    shorthand: 'export const make = (universalIdentifier: string) => ({ universalIdentifier });',
    'computed-key': "export default { ['universalIdentifier']: 'evento-1' };",
    'other-module':
      "import { A_UNIVERSAL_IDENTIFIER } from 'src/domain/ids';\nexport default { universalIdentifier: A_UNIVERSAL_IDENTIFIER };",
    package:
      "import { A_UNIVERSAL_IDENTIFIER } from 'constants/ids';\nexport default { universalIdentifier: A_UNIVERSAL_IDENTIFIER };",
    'other-constant':
      "import { APP_DISPLAY_NAME } from 'src/constants/ids';\nexport default { universalIdentifier: APP_DISPLAY_NAME };",
    standard:
      "import { STANDARD_OBJECT } from 'twenty-sdk/define';\nexport default { universalIdentifier: STANDARD_OBJECT.person.universalIdentifier };"
  };

  expect(await findings(cases)).toEqual(everyCase(cases, own));
});

test('a reference is checked in the same way, one by one inside a list', async () => {
  const cases = {
    generated: 'export default { objectUniversalIdentifier: crypto.randomUUID() };',
    'derived-from-a-variable':
      "import { getFieldUniversalIdentifier } from 'twenty-sdk/define';\nexport const point = (name: string) => ({ fieldMetadataUniversalIdentifier: getFieldUniversalIdentifier({ name }) });",
    'derived-from-unknown-options':
      "import { getFieldUniversalIdentifier } from 'twenty-sdk/define';\nexport const point = (options: object) => ({ fieldMetadataUniversalIdentifier: getFieldUniversalIdentifier({ ...options }) });",
    'derived-elsewhere':
      "import { getFieldUniversalIdentifier } from './ids';\nexport default { fieldMetadataUniversalIdentifier: getFieldUniversalIdentifier({ name: 'createdAt' }) };",
    dynamic:
      "import { STANDARD_OBJECT } from 'twenty-sdk/define';\nexport const point = (name: string) => ({ objectUniversalIdentifier: STANDARD_OBJECT[name].universalIdentifier });",
    'local-lookalike':
      "const STANDARD_OBJECT = { person: 'a' };\nexport default { objectUniversalIdentifier: STANDARD_OBJECT.person };",
    'other-export':
      "import { FieldType } from 'twenty-sdk/define';\nexport default { objectUniversalIdentifier: FieldType.TEXT };",
    'other-package':
      "import { STANDARD_OBJECT } from 'some-sdk';\nexport default { objectUniversalIdentifier: STANDARD_OBJECT.person };",
    list: `export default { fieldUniversalIdentifiers: [${uuid}, 'evento-1'] };`,
    'list-spread':
      'export const make = (ids: string[]) => ({ fieldUniversalIdentifiers: [...ids] });',
    'list-variable': 'export const make = (ids: string[]) => ({ fieldUniversalIdentifiers: ids });',
    nested:
      "export default { fields: [{ relationTargetObjectMetadataUniversalIdentifier: 'evento-1' }] };"
  };

  expect(await findings(cases)).toEqual(everyCase(cases, referenced));
});

test('a constant named *_UNIVERSAL_IDENTIFIER is a literal in src/constants', async () => {
  const path = 'apps/twenty/src/constants';

  expect(
    await lintRule('stable-identifiers', {
      [`${path}/literal.ts`]: `export const A_UNIVERSAL_IDENTIFIER = ${uuid};\nconst APP_DISPLAY_NAME = 'Eventi';\nexport { APP_DISPLAY_NAME };`,
      [`${path}/combined.ts`]:
        "import { A_UNIVERSAL_IDENTIFIER } from './literal';\nexport const NAMES = { [A_UNIVERSAL_IDENTIFIER]: 'a' };",
      [`${path}/alias.ts`]:
        "import { A_UNIVERSAL_IDENTIFIER } from './literal';\nexport const B_UNIVERSAL_IDENTIFIER = A_UNIVERSAL_IDENTIFIER;",
      [`${path}/destructured.ts`]:
        'export const { A_UNIVERSAL_IDENTIFIER } = { A_UNIVERSAL_IDENTIFIER: crypto.randomUUID() };',
      [`${path}/foreign.ts`]:
        "import { A_UNIVERSAL_IDENTIFIER } from 'some-sdk';\nexport { A_UNIVERSAL_IDENTIFIER };",
      [`${path}/generated.ts`]: 'export const A_UNIVERSAL_IDENTIFIER = crypto.randomUUID();',
      [`${path}/reassigned.ts`]: `export let A_UNIVERSAL_IDENTIFIER = ${uuid};\nA_UNIVERSAL_IDENTIFIER = crypto.randomUUID();`,
      [`${path}/reexported.ts`]: "export { A_UNIVERSAL_IDENTIFIER } from 'some-sdk';",
      [`${path}/renamed.ts`]:
        'const id = crypto.randomUUID();\nexport { id as A_UNIVERSAL_IDENTIFIER };',
      [`${path}/version.ts`]: `export const A_UNIVERSAL_IDENTIFIER = ${uuidV1};`
    })
  ).toEqual(
    [
      'alias',
      'destructured',
      'foreign',
      'generated',
      'reassigned',
      'reexported',
      'renamed',
      'version'
    ].map((name) => `${path}/${name}.ts: ${declared}`)
  );
});

test('tests and files outside the Twenty app may use any identifier', async () => {
  const source = 'export default { universalIdentifier: crypto.randomUUID() };';

  expect(
    await lintRule('stable-identifiers', {
      'apps/landing/src/i18n/it.ts': source,
      'apps/twenty/scripts/seed.ts': source,
      'apps/twenty/src/__tests__/schema.ts': source,
      'apps/twenty/src/constants/ids.test.ts':
        'const A_UNIVERSAL_IDENTIFIER = crypto.randomUUID();',
      'apps/twenty/src/domain/event.test.ts': source
    })
  ).toEqual([]);
});
