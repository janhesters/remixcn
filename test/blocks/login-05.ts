// Login 05's parameters and own cases, which test/login-blocks.test.e2e.ts runs.
// It asks only for an email address, to send a sign-in link.
import type { LoginBlockTests } from '../block-tests.ts'

export default {
  params: { providers: ['Continue with Apple', 'Continue with Google'], password: false },
} satisfies LoginBlockTests
