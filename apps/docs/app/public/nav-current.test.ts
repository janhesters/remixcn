import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { navigation } from '../pages.ts'
import { href } from '../site.ts'
import { currentStates } from './nav-current.ts'

/** Each link the sidebar marks on a page, with its state, such as `Components: true`. */
function marked(path: string) {
  let items = navigation.flatMap((group) => group.items.map((item) => ({ ...item, group: group.title })))
  let states = currentStates(items, href(path))
  return items.flatMap((item, index) => (states[index] ? [`${item.group} ${item.title}: ${states[index]}`] : []))
}

describe('the current page and its section in the navigation (#230)', () => {
  it('marks Components and the component on Accordion and Alert, with one current page', () => {
    assert.deepEqual(marked('docs/components/accordion/'), ['Sections Components: true', 'Components Accordion: page'])
    assert.deepEqual(marked('docs/components/alert/'), ['Sections Components: true', 'Components Alert: page'])
  })

  it('marks Components as the current page on its index, and leaves it out on an unrelated article', () => {
    assert.deepEqual(marked('docs/components/'), ['Sections Components: page'])
    assert.deepEqual(marked('docs/theming/'), ['Sections Theming: page', 'Get Started Theming: true'])
    assert.deepEqual(marked('docs/'), ['Sections Introduction: page'])
  })

  it('marks the other sections the same way, and none on a page only the header or another page links', () => {
    assert.deepEqual(marked('docs/ai-elements/chat/'), ['Sections AI Elements: true', 'AI Elements Chat: page'])
    assert.deepEqual(marked('docs/ai-elements/'), ['Sections AI Elements: page', 'AI Elements Introduction: true'])
    assert.deepEqual(marked('docs/registry/faq/'), ['Sections Registry: true', 'Registry FAQ: page'])
    assert.deepEqual(marked('docs/mcp/'), [])
    assert.deepEqual(marked(''), [])
  })

  it('gives the page state to the first link to the page, and marks a later one and a section current in its list', () => {
    let links = [
      { href: '/docs/components/', section: true },
      { href: '/docs/components/accordion/' },
      { href: '/docs/' },
      { href: '/docs/components/accordion/' },
    ]
    assert.deepEqual(currentStates(links, '/docs/components/accordion/'), ['true', 'page', undefined, 'true'])
    assert.deepEqual(currentStates(links, '/docs/components/'), ['page', undefined, undefined, undefined])
    assert.deepEqual(currentStates(links, '/docs/theming/'), [undefined, undefined, undefined, undefined])
  })
})
