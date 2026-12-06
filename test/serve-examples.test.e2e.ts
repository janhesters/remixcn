import { describe, it } from 'remix/test'

import { assertCleanupsEnd, cleanupTimeout } from './cleanup-fixture.ts'

describe('serveExamples cleanup', () => {
  it(
    "closes the contexts beside the runner's page before its server, and a server t.serve() never took, so no request keeps the file from reporting",
    cleanupTimeout,
    (t) => assertCleanupsEnd(t, 'test/fixtures/examples-cleanup', 'held-request.test.e2e.ts'),
  )
})
