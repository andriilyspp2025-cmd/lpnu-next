import { defineConfig, devices } from '@playwright/test';

const env = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env;
const isCI = Boolean(env?.CI);
const channel = env?.PW_CHANNEL ?? (isCI ? undefined : 'chrome');

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  forbidOnly: isCI,
  retries: isCI ? 1 : 0,
  timeout: 30_000,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: 'http://127.0.0.1:4321',
    trace: 'on-first-retry'
  },
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        ...(channel ? { channel } : {})
      }
    }
  ],
  webServer: {
    command: 'node ./dist/server/entry.mjs',
    url: 'http://127.0.0.1:4321/api/health',
    reuseExistingServer: !isCI,
    timeout: 30_000,
    env: {
      HOST: '127.0.0.1',
      PORT: '4321'
    }
  }
});
