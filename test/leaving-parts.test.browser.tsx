import * as assert from 'remix/assert'
import type { Handle, RemixNode } from 'remix/component'
import { render } from 'remix/component/test'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { CarouselBasic } from '../registry/examples/carousel-example.tsx'
import { ComboboxBasic, ComboboxInPopup, ComboboxMultiple } from '../registry/examples/combobox-example.tsx'
import { CommandInline } from '../registry/examples/command-example.tsx'
import { SelectBasic } from '../registry/examples/select-example.tsx'

interface PageProps {
  shows: boolean
  children?: RemixNode
}

/** A page that opens in place over the one before it: its content goes, its document stays. */
function Page(handle: Handle<PageProps>) {
  return () => <main>{handle.props.shows ? handle.props.children : <h1>Next page</h1>}</main>
}

async function settle() {
  for (let round = 0; round < 4; round++) await new Promise((resolve) => setTimeout(resolve))
  await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
  // Past the widgets' own short timers, such as a typeahead's or a hover's.
  await new Promise((resolve) => setTimeout(resolve, 300))
}

/** Every error the page reports until the test ends. */
function pageErrors(t: TestContext) {
  let errors: string[] = []
  let record = (event: ErrorEvent | PromiseRejectionEvent) => {
    event.preventDefault()
    errors.push(String('reason' in event ? event.reason : (event.error ?? event.message)))
  }
  window.addEventListener('error', record)
  window.addEventListener('unhandledrejection', record)
  t.after(() => {
    window.removeEventListener('error', record)
    window.removeEventListener('unhandledrejection', record)
  })
  return errors
}

// Regression: since Remix 3.5 a removed Context lost its value before its parts heard that they leave, so the focusout of
// a focused part threw "select.trigger() must sit inside select.Context"; https://github.com/janhesters/remixcn/pull/1383
describe('a focused widget that leaves with its Context', () => {
  let widgets: { name: string; example: RemixNode; control: string; open?: boolean }[] = [
    { name: 'carousel', example: <CarouselBasic />, control: 'button:not(:disabled)' },
    { name: 'combobox', example: <ComboboxBasic />, control: 'input[role=combobox]' },
    { name: 'open combobox', example: <ComboboxBasic />, control: 'input[role=combobox]', open: true },
    { name: 'open multiple combobox', example: <ComboboxMultiple />, control: 'input[role=combobox]', open: true },
    { name: 'open combobox in a popup', example: <ComboboxInPopup />, control: 'button', open: true },
    { name: 'command', example: <CommandInline />, control: 'input[role=combobox]' },
    { name: 'select', example: <SelectBasic />, control: 'button' },
    { name: 'open select', example: <SelectBasic />, control: 'button', open: true },
  ]
  for (let { name, example, control, open } of widgets) {
    it(`reports no error: ${name}`, async (t) => {
      let errors = pageErrors(t)
      let result = render(<Page shows>{example}</Page>)
      t.after(result.cleanup)
      await settle()
      let target = result.$(control) as HTMLElement | null
      assert.ok(target, `no ${control}`)
      target.focus()
      if (open) {
        target.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true, cancelable: true }))
        await settle()
        if (target.getAttribute('aria-expanded') !== 'true') target.click()
      }
      await settle()
      if (open) assert.equal(target.getAttribute('aria-expanded'), 'true', 'it is open')
      assert.notEqual(document.activeElement, document.body, 'focus is in the widget')
      await result.act(() => result.root.render(<Page shows={false}>{example}</Page>))
      await settle()
      assert.equal(result.container.textContent, 'Next page')
      assert.deepEqual(errors, [])
    })
  }
})
