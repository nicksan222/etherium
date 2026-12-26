import { definePlugin } from 'vite-plus/lint/plugins';

import assertionBoundary from './rules/assertion-boundary.ts';
import authenticatedRoutes from './rules/authenticated-routes.ts';
import domainPurity from './rules/domain-purity.ts';
import entityShape from './rules/entity-shape.ts';
import environment from './rules/environment.ts';
import explainedExceptions from './rules/explained-exceptions.ts';
import layerDependencies from './rules/layer-dependencies.ts';
import noDeepRelativeImports from './rules/no-deep-relative-imports.ts';
import noDoubleAssertion from './rules/no-double-assertion.ts';
import noErrorMessageMatching from './rules/no-error-message-matching.ts';
import preserveErrorCause from './rules/preserve-error-cause.ts';
import sourceLayout from './rules/source-layout.ts';
import stableIdentifiers from './rules/stable-identifiers.ts';
import testGuardAssertions from './rules/test-guard-assertions.ts';

export default definePlugin({
  meta: { name: 'events' },
  rules: {
    'assertion-boundary': assertionBoundary,
    'authenticated-routes': authenticatedRoutes,
    'domain-purity': domainPurity,
    'entity-shape': entityShape,
    environment: environment,
    'explained-exceptions': explainedExceptions,
    'layer-dependencies': layerDependencies,
    'no-deep-relative-imports': noDeepRelativeImports,
    'no-double-assertion': noDoubleAssertion,
    'no-error-message-matching': noErrorMessageMatching,
    'preserve-error-cause': preserveErrorCause,
    'source-layout': sourceLayout,
    'stable-identifiers': stableIdentifiers,
    'test-guard-assertions': testGuardAssertions
  }
});
