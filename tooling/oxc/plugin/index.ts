import { definePlugin } from 'vite-plus/lint/plugins';

import sourceLayout from './rules/source-layout.ts';

export default definePlugin({
  meta: { name: 'events' },
  rules: {
    'source-layout': sourceLayout
  }
});
