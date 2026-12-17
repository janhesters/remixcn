/** Whether this server runs under `bun run docs:dev`, whose runner sets REMIX_BUN_HMR for its child. */
export const isBunHmr = process.env.NODE_ENV === 'development' && process.env.REMIX_BUN_HMR === '1'
