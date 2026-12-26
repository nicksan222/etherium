/**
 * ╭──────────────────────────────────────────────────────────────────────────────────────────╮
 * │ @file Require a signed-in user on every HTTP route.                                      │
 * │                                                                                          │
 * │ Prevents:                                                                                │
 * │ Routes that are public by mistake: isAuthRequired missing, false or only known at run    │
 * │ time, settings built elsewhere, and server routes, which Twenty never authenticates.     │
 * │ A deliberate public route carries an exception comment with its reason.                  │
 * │                                                                                          │
 * │ Allowed:                                                                                 │
 * │   httpRouteTriggerSettings: { path: '/a', httpMethod: 'POST', isAuthRequired: true }     │
 * │                                                                                          │
 * │ Rejected:                                                                                │
 * │   httpRouteTriggerSettings: { path: '/a', httpMethod: 'POST', isAuthRequired: false }    │
 * │   serverRouteTriggerSettings: { httpMethods: ['POST'] }                                  │
 * ╰──────────────────────────────────────────────────────────────────────────────────────────╯
 */

import { defineRule } from 'vite-plus/lint/plugins';
import type { ESTree } from 'vite-plus/lint/plugins';

import { testFile, twentySource } from '../paths.ts';
import { propertyValue, staticName, unwrapped } from '../syntax.ts';

const exception =
  'For a public route, add oxlint-disable-next-line events/authenticated-routes -- <reason> above.';

const advice = new Map([
  [
    'httpRouteTriggerSettings',
    `Write isAuthRequired: true in an inline httpRouteTriggerSettings object. ${exception}`
  ],
  [
    'serverRouteTriggerSettings',
    `Use httpRouteTriggerSettings with isAuthRequired: true; server routes are always public. ${exception}`
  ]
]);

function authenticated(name: string, settings: ESTree.Node): boolean {
  const required = propertyValue(unwrapped(settings), 'isAuthRequired');

  return (
    name === 'httpRouteTriggerSettings' && required?.type === 'Literal' && required.value === true
  );
}

export default defineRule({
  meta: { type: 'problem' },
  create(context) {
    if (twentySource(context.filename) === undefined || testFile(context.filename)) return {};

    return {
      // Every object counts, so settings shared through a spread are checked where they are written.
      ObjectExpression({ properties }) {
        for (const property of properties) {
          if (property.type === 'SpreadElement') continue;

          const name = staticName(property.key, property.computed) ?? '';
          const message = advice.get(name);

          if (message && !authenticated(name, property.value))
            context.report({ node: property.key, message });
        }
      }
    };
  }
});
