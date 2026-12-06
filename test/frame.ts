import type { TestContext } from 'remix/test'

export interface Frame<Module> {
  /** The iframe element: setting its width resizes the frame's window. */
  element: HTMLIFrameElement
  /** The frame's own window. */
  view: Window & typeof globalThis
  /** The frame's document. */
  document: Document
  /** The module, imported by the frame's own window. */
  module: Module
}

/**
 * Opens a same-origin frame of the given size in a browser test and imports a
 * module into the frame's own window, as an app inside a frame runs it, so the
 * module reads that window's globals, such as its size and its element classes.
 * The browser runner no longer gives every engine a frame of its own (#735):
 * Firefox runs each file in a top-level window. Pass the module's URL, such as
 * `new URL('./modal.ts', import.meta.url)`. The frame goes when the test ends.
 */
export async function openFrame<Module>(
  t: TestContext,
  url: URL,
  { width, height }: { width: number; height: number },
): Promise<Frame<Module>> {
  let element = document.createElement('iframe')
  element.style.cssText = `display: block; width: ${width}px; height: ${height}px; border: 0`
  element.srcdoc = '<!doctype html><html><head><meta charset="utf-8"></head><body></body></html>'
  let loaded = new Promise((resolve) => element.addEventListener('load', resolve, { once: true }))
  document.body.append(element)
  t.after(() => element.remove())
  await loaded

  let view = element.contentWindow as Window & typeof globalThis
  let module = await new Promise<Module>((resolve) => {
    let receiver = view as unknown as { imported: (module: Promise<Module>) => void }
    receiver.imported = resolve
    let script = view.document.createElement('script')
    script.textContent = `window.imported(import(${JSON.stringify(url.href)}))`
    view.document.head.append(script)
  })
  return { element, view, document: view.document, module }
}
