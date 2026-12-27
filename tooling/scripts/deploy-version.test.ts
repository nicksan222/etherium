import { expect, test } from 'vite-plus/test';

const root = new URL('../../', import.meta.url);

test('deploys the Twenty version the app is built for', async () => {
  const app = await Bun.file(new URL('apps/twenty/package.json', root)).json();
  const content = await Bun.file(new URL('deploy/twenty/Dockerfile', root)).text();
  const deployed = /^FROM twentycrm\/twenty:v(?<version>[\d.]+)@/m.exec(content);

  expect(deployed?.groups?.version).toBe(app.devDependencies['twenty-sdk']);
});
