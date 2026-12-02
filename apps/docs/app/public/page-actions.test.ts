import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { articlePrompt, pageActions } from './page-actions.ts'

describe('pageActions', () => {
  it('lists View as Markdown, then ChatGPT, Claude and Scira, each at its HTTPS address with one encoded q (C-3560)', () => {
    let article = 'https://remixcn.com/docs/components/button/'
    let actions = pageActions('/docs/components/button.md', article)

    assert.deepEqual(
      actions.map((action) => action.label),
      ['View as Markdown', 'Open in ChatGPT', 'Open in Claude', 'Open in Scira'],
    )
    assert.equal(actions[0]!.href, '/docs/components/button.md')

    let prompt =
      'Help me understand how to use the RemixCN documentation at https://remixcn.com/docs/components/button/.'
    assert.equal(articlePrompt(article), prompt)
    for (let [action, address] of [
      [actions[1]!, 'https://chatgpt.com/'],
      [actions[2]!, 'https://claude.ai/new'],
      [actions[3]!, 'https://scira.ai/'],
    ] as const) {
      let url = new URL(action.href)
      assert.equal(`${url.origin}${url.pathname}`, address)
      assert.deepEqual([...url.searchParams.keys()], ['q'])
      assert.equal(url.searchParams.get('q'), prompt)
      assert.ok(!url.search.includes(' '), 'the prompt is encoded')
    }
  })
})
