import { on } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { mountMixins } from '../../test/mixin-mount.tsx'
import { button } from '../ui/button.tsx'
import { item } from '../ui/item.tsx'
import { confirmation, confirmationDecisionType, onConfirmationDecision } from './confirmation-mixins.tsx'
import type { ConfirmationContextProps, ConfirmationDecisionEvent } from './confirmation-mixins.tsx'

const inContext = (props: Partial<ConfirmationContextProps> = {}) => {
  return (element: RemixNode) => (
    <confirmation.Context approvalId="approval-1" {...props}>
      {element}
    </confirmation.Context>
  )
}

function question(
  decide: (event: ConfirmationDecisionEvent) => void = () => {},
  { description }: { description?: string } = {},
) {
  return (
    <section mix={[confirmation(), onConfirmationDecision(decide)]}>
      <h3 mix={confirmation.title()}>Run rm -rf dist?</h3>
      {description === undefined ? null : <p mix={confirmation.description()}>{description}</p>}
      <button name="deny" mix={confirmation.deny()}>
        Deny
      </button>
      <button name="approve" mix={confirmation.approve()}>
        Approve
      </button>
      <output mix={confirmation.status()}>
        <b mix={confirmation.answer('approved')}>Approved</b>
        <b mix={confirmation.answer('denied')}>Denied</b>
      </output>
    </section>
  )
}

function find<Node extends HTMLElement = HTMLButtonElement>(root: ParentNode, selector: string) {
  let found = root.querySelector<Node>(selector)
  if (!found) throw new Error(`No ${selector}`)
  return found
}

const approve = (root: ParentNode) => find(root, '[name="approve"]')
const deny = (root: ParentNode) => find(root, '[name="deny"]')
const status = (root: ParentNode) => find<HTMLElement>(root, '[role="status"]')

/** The words the status shows, without the answer it hides. */
function answer(root: ParentNode) {
  if (status(root).hidden) return ''
  return [...status(root).children]
    .filter((node) => !(node as HTMLElement).hidden)
    .map((node) => node.textContent)
    .join()
}

const frame = () => new Promise((resolve) => requestAnimationFrame(resolve))

describe('confirmation mixins in the browser', () => {
  it('take over the server HTML in place, enable the buttons, and send one decision for presses that come at once', async (t) => {
    let decisions: string[] = []
    let { element, act } = await mountMixins(
      t,
      question((event) => void decisions.push(`${event.approvalId} ${event.approved}`)),
      { within: inContext(), server: true },
    )
    await act(frame)
    assert.equal(approve(element).disabled, false)
    assert.equal(element.getAttribute('aria-labelledby'), find(element, 'h3').id)
    assert.equal(element.hasAttribute('aria-describedby'), false)
    assert.equal(answer(element), '')

    await act(() => {
      approve(element).click()
      approve(element).click()
      deny(element).click()
    })

    assert.deepEqual(decisions, ['approval-1 true'])
    assert.equal(element.dataset.confirmation, 'approved')
    assert.deepEqual([approve(element).hidden, deny(element).hidden], [true, true])
    assert.equal(answer(element), 'Approved')
  })

  it('keep the question waiting when a listener cancels the decision, and take the next press', async (t) => {
    let keep = true
    let { element, act } = await mountMixins(
      t,
      question((event) => {
        if (keep) event.preventDefault()
      }),
      { within: inContext() },
    )
    await act(frame)

    await act(() => deny(element).click())
    assert.equal(element.dataset.confirmation, 'pending')
    assert.equal(deny(element).hidden, false)

    keep = false
    await act(() => deny(element).click())
    assert.equal(answer(element), 'Denied')
  })

  it('ask again for a new approval, and show the earlier answer for one already answered', async (t) => {
    let decisions: string[] = []
    let { element, act, update } = await mountMixins(
      t,
      question((event) => void decisions.push(`${event.approvalId} ${event.approved}`)),
      { within: inContext() },
    )
    await act(frame)

    await act(() => deny(element).click())
    await update({ within: inContext({ approvalId: 'approval-2' }) })
    assert.equal(element.dataset.confirmation, 'pending')
    assert.equal(approve(element).hidden, false)
    await act(() => approve(element).click())
    await update({ within: inContext({ approvalId: 'approval-1' }) })

    assert.equal(answer(element), 'Denied')
    assert.deepEqual(decisions, ['approval-1 false', 'approval-2 true'])
  })

  it("give the answer the focus of the button that hides, also when the owner's answer hides it, and leave other focus alone", async (t) => {
    let pressed = await mountMixins(t, question(), { within: inContext() })
    await pressed.act(frame)
    deny(pressed.element).focus()
    await pressed.act(() => deny(pressed.element).click())
    assert.equal(document.activeElement, status(pressed.element))

    let owned = await mountMixins(t, question(), { within: inContext() })
    await owned.act(frame)
    approve(owned.element).focus()
    await owned.update({ within: inContext({ approved: true }) })
    assert.equal(document.activeElement, status(owned.element))
    assert.equal(answer(owned.element), 'Approved')

    let outside = document.createElement('button')
    document.body.append(outside)
    t.after(() => outside.remove())
    let elsewhere = await mountMixins(t, question(), { within: inContext() })
    await elsewhere.act(frame)
    outside.focus()
    await elsewhere.update({ within: inContext({ approved: false }) })
    assert.equal(answer(elsewhere.element), 'Denied')
    assert.equal(document.activeElement, outside)
  })

  it('leave focus alone when the question renders with its answer already given', async (t) => {
    let focused: EventTarget[] = []
    let listen = (event: FocusEvent) => void focused.push(event.target!)
    document.addEventListener('focusin', listen)
    t.after(() => document.removeEventListener('focusin', listen))
    ;(document.activeElement as HTMLElement | null)?.blur()
    let { element, act } = await mountMixins(t, question(), { within: inContext({ approved: true }), server: true })
    await act(frame)

    assert.equal(answer(element), 'Approved')
    assert.equal(document.activeElement, document.body)
    assert.deepEqual(focused, [])
  })

  it("send nothing while the Context or the caller's own attribute disables a button", async (t) => {
    let decisions = 0
    let { element, act, update } = await mountMixins(
      t,
      question(() => void decisions++),
      { within: inContext({ disabled: true }) },
    )
    await act(frame)
    assert.deepEqual([approve(element).disabled, deny(element).disabled], [true, true])
    await act(() => approve(element).dispatchEvent(new MouseEvent('click', { bubbles: true })))
    assert.equal(decisions, 0)

    await update({ within: inContext() })
    assert.equal(approve(element).disabled, false)

    let own = await mountMixins<HTMLButtonElement>(t, <button disabled mix={confirmation.approve()} />)
    await own.act(frame)
    assert.equal(own.element.disabled, true)
  })

  it("announce the brief's Approve button on an Item without a Context, through on() and its type", async (t) => {
    let decisions: Array<[boolean, string]> = []
    let { element, act } = await mountMixins(
      t,
      <div
        mix={[
          item(),
          confirmation(),
          on(confirmationDecisionType, (event) => void decisions.push([event.approved, event.approvalId])),
        ]}
      >
        <button name="approve" mix={[button(), confirmation.approve()]}>
          Approve
        </button>
      </div>,
    )
    await act(frame)
    assert.equal(approve(element).disabled, false)
    await act(() => approve(element).click())

    assert.deepEqual(decisions, [[true, '']])
    assert.equal(element.dataset.confirmation, 'pending', 'the caller shows the answer')
  })

  it('leave a press the caller cancels alone, and stop announcing once the role goes', async (t) => {
    let decisions = 0
    let count = onConfirmationDecision(() => void decisions++)
    let { element, act, update } = await mountMixins<HTMLButtonElement>(
      t,
      <button mix={[on('click', (event) => event.preventDefault()), confirmation.deny(), count]}>Deny</button>,
    )
    await act(frame)
    await act(() => element.click())
    assert.equal(decisions, 0)

    await update({ element: <button mix={[confirmation.deny(), count]}>Deny</button> })
    await act(frame)
    await act(() => element.click())
    assert.equal(decisions, 1)

    await update({ element: <button mix={count}>Deny</button> })
    await act(() => element.click())
    assert.equal(decisions, 1)
  })

  it('hydrate with and without a description, track dynamic descriptions, and keep caller ARIA attributes', async (t) => {
    let described = await mountMixins(t, question(undefined, { description: 'It deletes the build output.' }), {
      within: inContext(),
      server: true,
    })
    await described.act(frame)
    let paragraph = find<HTMLElement>(described.element, 'p')
    assert.equal(described.element.getAttribute('aria-labelledby'), find(described.element, 'h3').id)
    assert.equal(described.element.getAttribute('aria-describedby'), paragraph.id)

    await described.update({ element: question() })
    await described.act(frame)
    assert.equal(described.element.hasAttribute('aria-describedby'), false)

    await described.update({ element: question(undefined, { description: 'Back again.' }) })
    await described.act(frame)
    assert.equal(described.element.getAttribute('aria-describedby'), find<HTMLElement>(described.element, 'p').id)

    function NestedDescription(handle: Handle<{ text: string }>) {
      return () => <p mix={confirmation.description()}>{handle.props.text}</p>
    }

    let nested = await mountMixins(
      t,
      <section mix={confirmation()}>
        <h3 mix={confirmation.title()}>Run deploy?</h3>
        <NestedDescription text="Uploads this branch." />
      </section>,
      { within: inContext(), server: true },
    )
    await nested.act(frame)
    assert.equal(nested.element.getAttribute('aria-describedby'), find<HTMLElement>(nested.element, 'p').id)

    let explicit = await mountMixins(
      t,
      <section aria-labelledby="own-title" aria-describedby="own-note" mix={confirmation()}>
        <h3 mix={confirmation.title()}>Run deploy?</h3>
        <p mix={confirmation.description()}>Uploads this branch.</p>
      </section>,
      { within: inContext(), server: true },
    )
    await explicit.act(frame)
    assert.equal(explicit.element.getAttribute('aria-labelledby'), 'own-title')
    assert.equal(explicit.element.getAttribute('aria-describedby'), 'own-note')
  })
})
