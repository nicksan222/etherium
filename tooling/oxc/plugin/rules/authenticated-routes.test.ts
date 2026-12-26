import { expect, test } from 'vite-plus/test';

import { lintRule } from '../test/lint-rule.ts';

const http =
  'Write isAuthRequired: true in an inline httpRouteTriggerSettings object. For a public route, add oxlint-disable-next-line events/authenticated-routes -- <reason> above.';

const server =
  'Use httpRouteTriggerSettings with isAuthRequired: true; server routes are always public. For a public route, add oxlint-disable-next-line events/authenticated-routes -- <reason> above.';

const route = (settings: string) => `import { defineLogicFunction } from 'twenty-sdk/define';
export default defineLogicFunction({
  name: 'route',
  ${settings}
});`;

test('routes that require a signed-in user are accepted', async () => {
  const problems = await lintRule('authenticated-routes', {
    'apps/twenty/src/logic-functions/authenticated.ts': route(
      "httpRouteTriggerSettings: { path: '/a', httpMethod: 'POST', isAuthRequired: true }"
    ),
    'apps/twenty/src/logic-functions/quoted.ts': route(
      "'httpRouteTriggerSettings': { ...shared, ['isAuthRequired']: true } satisfies Settings"
    ),
    'apps/twenty/src/logic-functions/no-route.ts': route("cronTriggerSettings: { pattern: '* *' }"),
    'apps/twenty/src/logic-functions/reader.ts':
      'export const read = ({ httpRouteTriggerSettings }: Config) => httpRouteTriggerSettings;',
    'apps/twenty/src/logic-functions/route.test.ts': route('httpRouteTriggerSettings: {}'),
    'apps/twenty/src/__tests__/route.ts': route('serverRouteTriggerSettings: {}'),
    'apps/landing/src/components/route.ts': route('httpRouteTriggerSettings: {}')
  });

  expect(problems).toEqual([]);
});

test('routes that are or may become public are rejected', async () => {
  const problems = await lintRule('authenticated-routes', {
    'apps/twenty/src/logic-functions/computed.ts': route(
      'httpRouteTriggerSettings: { isAuthRequired: true, [name]: false }'
    ),
    'apps/twenty/src/logic-functions/duplicate.ts': route(
      'httpRouteTriggerSettings: { isAuthRequired: true, isAuthRequired: false }'
    ),
    'apps/twenty/src/logic-functions/false.ts': route(
      "['httpRouteTriggerSettings']: { isAuthRequired: false }"
    ),
    'apps/twenty/src/logic-functions/missing.ts': route("httpRouteTriggerSettings: { path: '/a' }"),
    'apps/twenty/src/logic-functions/settings-variable.ts': route(
      'httpRouteTriggerSettings: settings'
    ),
    'apps/twenty/src/logic-functions/shorthand.ts': route('httpRouteTriggerSettings'),
    'apps/twenty/src/logic-functions/spread.ts': route(
      'httpRouteTriggerSettings: { isAuthRequired: true, ...shared }'
    ),
    'apps/twenty/src/logic-functions/string.ts': route(
      "httpRouteTriggerSettings: { isAuthRequired: 'true' }"
    ),
    'apps/twenty/src/logic-functions/variable.ts': route(
      'httpRouteTriggerSettings: { isAuthRequired }'
    ),
    'apps/twenty/src/routes.ts':
      'export const shared = { httpRouteTriggerSettings: { isAuthRequired: false } };',
    'apps/twenty/src/server-route.ts': route(
      "serverRouteTriggerSettings: { httpMethods: ['POST'], isAuthRequired: true }"
    )
  });

  expect(problems).toEqual([
    ...[
      'computed',
      'duplicate',
      'false',
      'missing',
      'settings-variable',
      'shorthand',
      'spread',
      'string',
      'variable'
    ].map((file) => `apps/twenty/src/logic-functions/${file}.ts: ${http}`),
    `apps/twenty/src/routes.ts: ${http}`,
    `apps/twenty/src/server-route.ts: ${server}`
  ]);
});

test('an exception comment with a reason allows one public route', async () => {
  const exception = (reason: string) =>
    `// oxlint-disable-next-line events/authenticated-routes -- ${reason}`;

  const problems = await lintRule('authenticated-routes', {
    'apps/twenty/src/logic-functions/registration.ts':
      route(`${exception('guests register without an account')}
  httpRouteTriggerSettings: {
    path: '/registrations',
    httpMethod: 'POST',
    isAuthRequired: false
  }`),
    'apps/twenty/src/logic-functions/webhook.ts':
      route(`${exception('the payment provider signs its own requests')}
  serverRouteTriggerSettings: {},
  httpRouteTriggerSettings: { isAuthRequired: false }`)
  });

  expect(problems).toEqual([`apps/twenty/src/logic-functions/webhook.ts: ${http}`]);
});
