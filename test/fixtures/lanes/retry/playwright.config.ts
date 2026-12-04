// As RemixCN's own config: one retry of a failed test in CI, none locally.
export default {
  projects: [{ name: 'chromium', use: { browserName: 'chromium' } }],
  retries: process.env.CI ? 1 : 0,
}
