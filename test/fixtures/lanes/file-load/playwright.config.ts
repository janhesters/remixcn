// As RemixCN's own config: one retry of a failed test in CI, none locally.
export default { retries: process.env.CI ? 1 : 0 }
