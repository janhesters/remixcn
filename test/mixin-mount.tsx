import { ref } from 'remix/component'
import { jsx } from 'remix/component/jsx-runtime'
import type { RemixElement, RemixNode } from 'remix/component'
import { renderToString } from 'remix/component/server'
import { render } from 'remix/component/test'
import type { RenderResult } from 'remix/component/test'
import type { TestContext } from 'remix/test'

/** Puts the element in a Context or another parent, such as `(element) => <popover.Context open>{element}</popover.Context>`. */
export type Within = (element: RemixNode) => RemixNode

export interface MixinMount<Node extends HTMLElement> extends RenderResult {
  /** The mounted element. Reading it after `unmount()` throws. */
  readonly element: Node
  /** Renders the same place again with a changed element or parent, so its mixins see new options without a new setup. */
  update(changes: { element?: RemixElement; within?: Within }): Promise<void>
  /** Removes the element and keeps what it sits in, so a test sees each mixin's cleanup. */
  unmount(): Promise<void>
}

/** The caller's native element with one more mixin last, which finds its host and changes nothing it renders. */
function probed(element: RemixElement, probe: RemixElement['props']['mix']) {
  if (typeof element.type !== 'string') throw new TypeError('mountMixins takes a native element, such as <button>')
  return jsx(element.type, { ...element.props, mix: [element.props.mix, probe] }, element.key)
}

/** The HTML the server writes for a native element and what it sits in, as an app's document holds it. */
export async function serverHtml(element: RemixElement, within?: Within) {
  return (await renderToString(within ? within(element) : element)).replace(/<head>[\s\S]*?<\/head>/, '')
}

/**
 * Mounts one native element, as a caller writes it with its `mix` list, in a
 * browser test, through Remix's own test renderer, optionally `within` a
 * Context. With `server`, it starts from the server's HTML and hydrates it in
 * place, as a page's client entry does. The mount goes when the test ends.
 */
export async function mountMixins<Node extends HTMLElement = HTMLElement>(
  t: TestContext,
  element: RemixElement,
  { within, server = false }: { within?: Within; server?: boolean } = {},
): Promise<MixinMount<Node>> {
  let current = { element, within }
  let host: Node | null = null
  let probe = ref((node, signal) => {
    host = node as Node
    signal.addEventListener('abort', () => {
      if (host === node) host = null
    })
  })
  let tree = () => {
    let node = probed(current.element, probe)
    return current.within ? current.within(node) : node
  }

  let container: HTMLElement | undefined
  if (server) {
    container = document.createElement('div')
    container.innerHTML = await serverHtml(element, within)
    document.body.append(container)
  }
  let result = render(tree(), { container })
  t.after(result.cleanup)

  return {
    ...result,
    get element() {
      if (host === null) throw new Error('No element is mounted')
      return host
    },
    update: (changes) => {
      current = { ...current, ...changes }
      return result.act(() => result.root.render(tree()))
    },
    unmount: () => result.act(() => result.root.render(current.within ? current.within(null) : null)),
  }
}
