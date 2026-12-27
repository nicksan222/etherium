import { expect, test } from 'vite-plus/test';

import app from '../../apps/twenty/package.json' with { type: 'json' };

const dockerfile = new URL('../../deploy/twenty/Dockerfile', import.meta.url);

test('deploys the Twenty version the app is built for', async () => {
  const content = await Bun.file(dockerfile).text();
  const deployed = /^FROM twentycrm\/twenty:v(?<version>[\d.]+)@/m.exec(content);

  expect(deployed?.groups?.version).toBe(app.devDependencies['twenty-sdk']);
});
