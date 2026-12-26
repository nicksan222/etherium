import { definePlugin } from 'vite-plus/lint/plugins';

import entityShape from './rules/entity-shape.ts';
import sourceLayout from './rules/source-layout.ts';
import stableIdentifiers from './rules/stable-identifiers.ts';

export default definePlugin({
  meta: { name: 'events' },
  rules: {
    'entity-shape': entityShape,
    'source-layout': sourceLayout,
    'stable-identifiers': stableIdentifiers
  }
});
