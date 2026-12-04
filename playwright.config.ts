import { defineConfig } from 'playwright/test'

// The browser and end-to-end lanes run in every engine RemixCN supports;
// `--project chromium` picks one locally. The Remix test runner doesn't retry,
// so `bun run check` reads `retries` and runs a failed test once more in CI,
// alone in its file and project, and reports it as flaky if it passes (#543).
export default defineConfig({
  retries: process.env.CI ? 1 : 0,
  projects: [
    { name: 'chromium', use: { browserName: 'chromium' } },
    { name: 'firefox', use: { browserName: 'firefox' } },
    { name: 'webkit', use: { browserName: 'webkit' } },
  ],
  use: {
    navigationTimeout: 10_000,
    actionTimeout: 5_000,
  },
})
