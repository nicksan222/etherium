import { runTwenty } from './run-twenty';
import { testServer } from './server';

export function teardown(): void {
  const result = runTwenty(['app', 'uninstall', '--yes']);

  if (!result.ok && result.error.code !== 'APP_NOT_INSTALLED')
    throw new Error(`App uninstall failed: ${result.error.code} ${result.error.message}`);
}

export async function setup(): Promise<void> {
  const health = await fetch(`${testServer.apiUrl}/healthz`);

  if (!health.ok) throw new Error(`${testServer.apiUrl} answered ${health.status}`);

  // The typed clients read these variables in the test workers, which inherit them.
  process.env.TWENTY_API_URL = testServer.apiUrl;
  process.env.TWENTY_API_KEY = testServer.apiKey;

  teardown();

  const result = runTwenty(['app', 'apply', '--create']);

  if (!result.ok) throw new Error(`App apply failed: ${result.error.code} ${result.error.message}`);
}
