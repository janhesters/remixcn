// Login 01's parameters and own cases, which test/login-blocks.test.e2e.ts runs.
import type { LoginBlockTests } from '../block-tests.ts'

export default {
  params: { providers: ['Login with Google'], password: true },
} satisfies LoginBlockTests
