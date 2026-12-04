// Signup 05's parameters and own cases, which test/signup-blocks.test.e2e.ts runs.
import type { SignupBlockTests } from '../block-tests.ts'

export default {
  params: { fields: ['email'], providers: ['Continue with Apple', 'Continue with Google'] },
} satisfies SignupBlockTests
