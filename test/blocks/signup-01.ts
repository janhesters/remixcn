// Signup 01's parameters and own cases, which test/signup-blocks.test.e2e.ts runs.
import type { SignupBlockTests } from '../block-tests.ts'

export default {
  params: { fields: ['name', 'email', 'password', 'confirmation'], providers: ['Sign up with Google'] },
} satisfies SignupBlockTests
