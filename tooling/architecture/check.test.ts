import { expect, test } from 'vite-plus/test';

import { architectureProblems } from './check.ts';

const uuid = (digit: number) => `${digit}aaaaaaa-0000-4000-8000-000000000000`;

const manifest = {
  'apps/twenty/package.json': JSON.stringify({
    dependencies: { 'date-fns': '4.1.0' },
    devDependencies: { 'twenty-sdk': '2.75.0', '@types/node': '24.7.2' }
  }),
  'apps/twenty/tsconfig.json': JSON.stringify({
    compilerOptions: {
      paths: { 'src/*': ['./src/*'], '@events/money': ['../../packages/money/index.ts'] }
    }
  })
};

/** Problems of an app with these files in `apps/twenty/src`. */
function problems(source: Record<string, string>): string[] {
  const files = Object.entries(source).map(
    ([path, text]) => [`apps/twenty/src/${path}`, text] as const
  );

  return architectureProblems(new Map([...Object.entries(manifest), ...files]));
}

type Side = { id: string; target: string; type?: string; imports?: string };

/** The properties both ways of declaring a relation share. */
const relation = ({ id, target, type = 'RELATION' }: Side) =>
  `universalIdentifier: ${id}, type: FieldType.${type}, name: 'field',
   relationTargetObjectMetadataUniversalIdentifier: STANDARD_OBJECT.person.universalIdentifier,
   relationTargetFieldMetadataUniversalIdentifier: ${target}`;

const field = (side: Side) => `${side.imports ?? ''}
  export default defineField({ ${relation(side)} });`;

const objectWithField = (side: Side) => `${side.imports ?? ''}
  export default defineObject({ nameSingular: 'event', fields: [{ ${relation(side)} }] });`;

const relationConstants = {
  'constants/universal-identifiers.ts': `
    export const EVENT_ON_STAND = '${uuid(1)}';
    export const FIELDS = { standsOnEvent: '${uuid(2)}' } as const;`
};

const imports = `
  import { EVENT_ON_STAND, FIELDS } from 'src/constants/universal-identifiers';
  import { defineField, defineObject, FieldType } from 'twenty-sdk/define';`;

test('accepts an empty repository', () => {
  expect(architectureProblems(new Map())).toEqual([]);
});

test('names every file that writes the same UUID, whatever its case', () => {
  const found = problems({
    'objects/event.ts': `defineObject({ universalIdentifier: '${uuid(1)}' });`,
    'objects/stand.ts': `defineObject({ universalIdentifier: '${uuid(1)}' });`,
    'front-components/planner.tsx': `const other = \`${uuid(1).toUpperCase()}\`;`
  });

  expect(found).toHaveLength(1);
  expect(found[0]).toContain(uuid(1));
  expect(found[0]).toContain('apps/twenty/src/objects/event.ts');
  expect(found[0]).toContain('apps/twenty/src/objects/stand.ts');
  expect(found[0]).toContain('apps/twenty/src/front-components/planner.tsx');
});

test('rejects one UUID under two constants of the same file', () => {
  const found = problems({
    'constants/universal-identifiers.ts': `
      export const EVENT = '${uuid(1)}';
      export const STAND = '${uuid(1)}';`
  });

  expect(found).toHaveLength(1);
  expect(found[0]).toContain('universal-identifiers.ts:2');
  expect(found[0]).toContain('universal-identifiers.ts:3');
});

test('names both entities that take their identifier from the same constant', () => {
  const event = `
    import { EVENT_ON_STAND as ID } from '../constants/universal-identifiers';
    export default defineObject({ universalIdentifier: ID, fields: [] });`;
  const stand = `${imports}
    export default defineObject({
      universalIdentifier: FIELDS.standsOnEvent,
      fields: [{ universalIdentifier: EVENT_ON_STAND }]
    });`;
  const found = problems({
    ...relationConstants,
    'objects/event.ts': event,
    'objects/stand.ts': stand
  });

  expect(found).toHaveLength(1);
  expect(found[0]).toContain(uuid(1));
  expect(found[0]).toContain('apps/twenty/src/objects/event.ts:3');
  expect(found[0]).toContain('apps/twenty/src/objects/stand.ts:6');
});

test('accepts an identifier that points to an entity defined elsewhere', () => {
  const application = `${imports}
    export default defineApplication({
      universalIdentifier: FIELDS.standsOnEvent,
      settingsFrontComponent: { universalIdentifier: EVENT_ON_STAND }
    });`;
  const settings = `${imports}
    export default defineSettingsFrontComponent({
      universalIdentifier: EVENT_ON_STAND,
      component: () => open({ universalIdentifier: EVENT_ON_STAND })
    });`;

  expect(
    problems({
      ...relationConstants,
      'application-config.ts': application,
      'front-components/settings.tsx': settings
    })
  ).toEqual([]);
});

test('accepts a shared constant, and a UUID repeated in a comment, a test or another app', () => {
  expect(
    architectureProblems(
      new Map([
        ['apps/twenty/src/constants/ids.ts', `export const EVENT = '${uuid(1)}';`],
        ['apps/twenty/src/objects/event.ts', `import { EVENT } from 'src/constants/ids';`],
        ['apps/twenty/src/objects/stand.ts', `import { EVENT } from '../constants/ids';`],
        ['apps/twenty/src/objects/hall.ts', `// '${uuid(1)}'`],
        ['apps/twenty/src/__tests__/server.ts', `const id = '${uuid(1)}';`],
        ['apps/twenty/src/objects/event.integration-test.ts', `const id = '${uuid(1)}';`],
        ['apps/landing/src/i18n/it.ts', `const id = '${uuid(1)}';`],
        ['apps/twenty/tsconfig.json', manifest['apps/twenty/tsconfig.json']]
      ])
    )
  ).toEqual([]);
});

test('accepts the two sides of a relation, inline or not, with constants or literals', () => {
  expect(
    problems({
      ...relationConstants,
      'fields/event-on-stand.ts': field({
        id: 'EVENT_ON_STAND',
        target: 'FIELDS.standsOnEvent',
        imports
      }),
      'objects/event.ts': objectWithField({
        id: 'FIELDS.standsOnEvent',
        target: 'EVENT_ON_STAND',
        imports
      })
    })
  ).toEqual([]);
});

test('follows namespace imports and local aliases to the same identifier', () => {
  expect(
    problems({
      ...relationConstants,
      'fields/event-on-stand.ts': field({
        id: 'event',
        target: 'IDS.FIELDS.standsOnEvent',
        imports: `import * as IDS from '../constants/universal-identifiers';
          const event = IDS.EVENT_ON_STAND;`
      }),
      'fields/stands-on-event.ts': field({
        id: 'FIELDS.standsOnEvent',
        target: 'EVENT_ON_STAND',
        imports
      })
    })
  ).toEqual([]);
});

test.for(['RELATION', 'MORPH_RELATION'])('rejects a %s without its opposite side', (type) => {
  const found = problems({
    ...relationConstants,
    'objects/event.ts': objectWithField({
      id: 'EVENT_ON_STAND',
      target: 'FIELDS.standsOnEvent',
      type,
      imports
    })
  });

  expect(found).toHaveLength(1);
  expect(found[0]).toContain('apps/twenty/src/objects/event.ts');
  expect(found[0]).toContain(uuid(1));
  expect(found[0]).toContain(uuid(2));
});

test('accepts a view that shows, filters or sorts by a field across a relation', () => {
  const acrossRelation = (id: number) => `{
    universalIdentifier: '${uuid(id)}',
    fieldMetadataUniversalIdentifier: EVENT_ON_STAND,
    relationTargetFieldMetadataUniversalIdentifier: FIELDS.standsOnEvent
  }`;
  const view = `${imports}
    export default defineView({
      fields: [${acrossRelation(3)}],
      filters: [${acrossRelation(4)}],
      sorts: [${acrossRelation(5)}]
    });`;

  expect(problems({ ...relationConstants, 'views/stands.ts': view })).toEqual([]);
});

test('rejects both sides when the opposite field points elsewhere', () => {
  const found = problems({
    'fields/event-on-stand.ts': field({ id: `'${uuid(1)}'`, target: 'STANDS_ON_EVENT' }),
    'fields/stands-on-event.ts': field({ id: 'STANDS_ON_EVENT', target: 'HALLS_ON_EVENT' })
  });

  expect(found).toHaveLength(2);
});

test('rejects a relation that names itself as its opposite side', () => {
  const side = { id: 'EVENT_ON_STAND', target: 'EVENT_ON_STAND', imports };

  expect(problems({ ...relationConstants, 'fields/event-on-stand.ts': field(side) })).toHaveLength(
    1
  );
});

test.for(['domain/money.ts', 'domain/quotes/total.ts', 'commands/approve.ts'])(
  'names the test that %s lacks',
  (path) => {
    const found = problems({ [path]: 'export const value = 1;' });

    expect(found).toHaveLength(1);
    expect(found[0]).toContain(`apps/twenty/src/${path}`);
    expect(found[0]).toContain(`apps/twenty/src/${path.replace('.ts', '.test.ts')}`);
  }
);

test('accepts tested commands and domain files, and other folders without tests', () => {
  expect(
    problems({
      'domain/money.ts': '',
      'domain/money.test.ts': '',
      'commands/approve.ts': '',
      'commands/approve.test.ts': '',
      'repositories/events.ts': ''
    })
  ).toEqual([]);
});

test('accepts declared packages, Node modules, relative files and tsconfig aliases', () => {
  expect(
    problems({
      'views/events.ts': `
        import { defineView } from 'twenty-sdk/define';
        import { format } from 'date-fns/format';
        import { createHash } from 'node:crypto';
        import { event } from './event';
        import { stand } from 'src/views/stand';
        import { money } from '@events/money';
        /** @see {import('astro').AstroConfig} */
        /** @type {import('astro').AstroConfig} */
        const text = "import 'astro'";`
    })
  ).toEqual([]);
});

test.for([
  ["import { defineConfig } from 'astro/config';", 'astro'],
  ["import type { Plugin } from 'vite-plus';", 'vite-plus'],
  ["import '@stylistic/eslint-plugin/rules';", '@stylistic/eslint-plugin'],
  ["export * from 'fallow';", 'fallow'],
  ["type Test = import('vitest').Test;", 'vitest'],
  ["const loaded = import('vitest');", 'vitest'],
  ["const loaded = require('vitest');", 'vitest'],
  ["import loaded = require('vitest');", 'vitest'],
  ["import { file } from 'bun';", 'bun'],
  ["import { events } from 'srcs/events';", 'srcs']
] as const)('rejects %s, which the app does not declare', ([text, name]) => {
  const found = problems({ 'views/events.tsx': text });

  expect(found).toHaveLength(1);
  expect(found[0]).toContain('apps/twenty/src/views/events.tsx');
  expect(found[0]).toContain(`\`${name}\``);
});

test('lets tests import the test runner of the root', () => {
  expect(problems({ 'views/events.test.ts': "import { test } from 'vite-plus/test';" })).toEqual(
    []
  );
});

test('checks .astro files oxlint cannot read, which have no TypeScript', () => {
  const pages = new Map([
    ['apps/landing/src/lib/Card.astro', '<p>Card</p>'],
    ['apps/landing/src/components/Link.astro', '<p>Link</p>\n<a href={import.meta.env.SITE}>x</a>'],
    ['apps/landing/src/pages/index.astro', '<h1>Eventi</h1>']
  ]);
  const found = architectureProblems(pages);

  expect(found).toHaveLength(2);
  expect(found[0]).toMatch(/^apps\/landing\/src\/lib\/Card\.astro: Move this file/);
  expect(found[1]).toMatch(/^apps\/landing\/src\/components\/Link\.astro:2: /);
});
