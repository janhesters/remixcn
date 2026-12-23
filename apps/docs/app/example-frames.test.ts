import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { frameSizes } from './example-frames.ts'

describe('frameSizes', () => {
  it("gives an example its own size, then its page's, then none", () => {
    let accordion = frameSizes('accordion', ['AccordionBasic', 'AccordionMultiple', 'AccordionCard', 'AccordionRtl'])
    assert.deepEqual(accordion('AccordionMultiple'), { height: '28.125rem' })
    assert.deepEqual(accordion('AccordionBasic'), { height: '18.75rem' })
    assert.deepEqual(frameSizes('button', ['ButtonDemo'])('ButtonDemo'), {})
  })

  it('names an example its page no longer shows', () => {
    assert.throws(() => frameSizes('tabs', ['TabsBasic']), /tabs shows no example TabsDemo/)
  })
})
