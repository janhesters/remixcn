import { renderToString } from 'remix/component/server'
import type { Props } from 'remix/component'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes, slots, tags } from '../../test/html.ts'
import {
  inputOTP,
  REGEXP_ONLY_CHARS,
  REGEXP_ONLY_DIGITS,
  REGEXP_ONLY_DIGITS_AND_CHARS,
  sanitizeOTP,
} from './input-otp.tsx'
import type { InputOTPContextProps } from './input-otp.tsx'

type CodeProps = Partial<Omit<InputOTPContextProps, 'children'>> & { input?: Props<'input'>; rootClass?: string }

/** Six slots in two groups, as shadcn's examples write them, with the caller's input and box. */
function sixSlots({ input = {}, rootClass, maxLength = 6, ...context }: CodeProps = {}) {
  return (
    <inputOTP.Context maxLength={maxLength} {...context}>
      <div class={rootClass} mix={inputOTP.root()}>
        <input {...input} mix={inputOTP.input()} />
        <div mix={inputOTP.group()}>
          <div mix={inputOTP.slot(0)} />
          <div mix={inputOTP.slot(1)} />
          <div mix={inputOTP.slot(2)} />
        </div>
        <div mix={inputOTP.separator()} />
        <div mix={inputOTP.group()}>
          <div mix={inputOTP.slot(3)} />
          <div mix={inputOTP.slot(4)} />
          <div mix={inputOTP.slot(5)} />
        </div>
      </div>
    </inputOTP.Context>
  )
}

/** What each slot draws, in order. */
function slotTexts(html: string) {
  return slots(html, 'input-otp-slot').map((slot) => slot.get('data-char') ?? '')
}

describe('inputOTP.input()', () => {
  it('makes your input the one native text input of a one-time code, with the autofill hint and length', async () => {
    let html = await renderToString(
      sixSlots({ input: { id: 'code', name: 'code', 'aria-label': 'Verification code' } }),
    )
    let inputs = tags(html, 'input')

    assert.equal(inputs.length, 1)
    let input = inputs[0].attributes
    assert.equal(input.get('data-slot'), 'input-otp-input')
    assert.equal(input.has('type'), false, 'a text box')
    assert.equal(input.get('autocomplete'), 'one-time-code')
    assert.equal(input.get('maxlength'), '6')
    assert.equal(input.get('inputmode'), 'numeric')
    assert.equal(input.get('spellcheck'), 'false')
    assert.equal(input.get('autocapitalize'), 'off')
    assert.equal(input.get('id'), 'code')
    assert.equal(input.get('name'), 'code')
    assert.equal(input.get('aria-label'), 'Verification code')
  })

  it('keeps the keyboard hints you write', async () => {
    let input = attributes(
      await renderToString(sixSlots({ input: { autocapitalize: 'characters', spellcheck: 'true' } })),
      'input',
    )

    assert.equal(input.get('autocapitalize'), 'characters')
    assert.equal(input.get('spellcheck'), 'true')
  })

  it('keeps your native constraints, form owner, states and descriptions', async () => {
    let input = attributes(
      await renderToString(
        sixSlots({
          input: {
            name: 'code',
            form: 'sign-in',
            required: true,
            minLength: 6,
            disabled: true,
            autocomplete: 'off',
            inputMode: 'text',
            'aria-invalid': true,
            'aria-describedby': 'code-hint code-error',
            'data-test': 'code',
          } as Props<'input'>,
        }),
      ),
      'input',
    )

    assert.equal(input.get('form'), 'sign-in')
    assert.ok(input.has('required'))
    assert.equal(input.get('minlength'), '6')
    assert.ok(input.has('disabled'))
    assert.equal(input.get('autocomplete'), 'off')
    assert.equal(input.get('inputmode'), 'text')
    assert.equal(input.get('aria-invalid'), 'true')
    assert.equal(input.get('aria-describedby'), 'code-hint code-error')
    assert.equal(input.get('data-test'), 'code')
  })

  it('keeps your pattern for native validation, and picks a keyboard for it', async () => {
    let digits = attributes(await renderToString(sixSlots({ input: { pattern: REGEXP_ONLY_DIGITS } })), 'input')
    let letters = attributes(await renderToString(sixSlots({ input: { pattern: REGEXP_ONLY_CHARS } })), 'input')
    let both = attributes(await renderToString(sixSlots({ input: { pattern: REGEXP_ONLY_DIGITS_AND_CHARS } })), 'input')

    assert.equal(digits.get('pattern'), '^\\d+$')
    assert.equal(digits.get('inputmode'), 'numeric')
    assert.equal(letters.get('inputmode'), 'text')
    assert.equal(both.get('inputmode'), 'text')
  })

  it('marks the input as waiting for the browser, so it can fall back to a plain text box', async () => {
    let html = await renderToString(sixSlots())

    assert.ok(attributes(html, 'input').has('data-pending'))
    assert.match(html, /@media \(scripting: none\)/)
  })
})

describe('inputOTP.Context', () => {
  it('shows the starting code in the slots, leading zeroes and all, and writes it as the reset value', async () => {
    let html = await renderToString(sixSlots({ defaultValue: '007123' }))

    assert.equal(attributes(html, 'input').get('value'), '007123')
    assert.deepEqual(slotTexts(html), ['0', '0', '7', '1', '2', '3'])
  })

  it('shows a controlled value, capped at the length', async () => {
    let html = await renderToString(sixSlots({ value: '0123456789' }))

    assert.equal(attributes(html, 'input').get('value'), '012345')
    assert.deepEqual(slotTexts(html), ['0', '1', '2', '3', '4', '5'])
  })

  it('writes a controlled value into the input, not a different default, so a form sent before hydration sends what the slots show', async () => {
    let html = await renderToString(sixSlots({ value: '123456', defaultValue: '654321', input: { name: 'code' } }))
    let cut = await renderToString(sixSlots({ value: '12345678', defaultValue: '654321' }))
    let empty = await renderToString(sixSlots({ value: '', defaultValue: '654321' }))

    assert.equal(attributes(html, 'input').get('value'), '123456')
    assert.deepEqual(slotTexts(html), ['1', '2', '3', '4', '5', '6'])
    assert.equal(attributes(cut, 'input').get('value'), '123456')
    assert.equal(attributes(empty, 'input').has('value'), false, 'an empty controlled code renders an empty input')
    assert.deepEqual(slotTexts(empty), ['', '', '', '', '', ''])
  })

  it('leaves the slots after the code empty, and shows a placeholder only while the code is empty', async () => {
    let partial = await renderToString(sixSlots({ defaultValue: '12', placeholder: '○○○○○○' }))
    let empty = await renderToString(sixSlots({ placeholder: '○○○○○○' }))

    assert.deepEqual(slotTexts(partial), ['1', '2', '', '', '', ''])
    assert.deepEqual(slotTexts(empty), ['○', '○', '○', '○', '○', '○'])
    assert.ok(slots(empty, 'input-otp-slot').every((slot) => slot.has('data-placeholder')))
    assert.equal(attributes(empty, 'input').get('placeholder'), '○○○○○○')
  })

  it('masks the slots and the input', async () => {
    let html = await renderToString(sixSlots({ defaultValue: '4821', mask: true }))
    let custom = await renderToString(sixSlots({ defaultValue: '4821', mask: '*' }))

    assert.equal(attributes(html, 'input').get('type'), 'password')
    assert.deepEqual(slotTexts(html), ['•', '•', '•', '•', '', ''])
    assert.deepEqual(slotTexts(custom), ['*', '*', '*', '*', '', ''])
    assert.equal(attributes(html, 'input').get('value'), '4821', 'the input keeps the real value')
  })
})

describe('inputOTP.root(), group(), slot() and separator()', () => {
  it('hides the slots, groups and separators from assistive technology, since the input holds the code', async () => {
    let html = await renderToString(sixSlots({ defaultValue: '123' }))
    let parts = tags(html).filter((tag) =>
      ['input-otp-group', 'input-otp-slot', 'input-otp-separator'].includes(tag.attributes.get('data-slot') ?? ''),
    )

    assert.equal(parts.length, 9)
    assert.deepEqual(
      parts.filter((part) => part.attributes.get('aria-hidden') !== 'true'),
      [],
    )
    assert.deepEqual(
      slots(html, 'input-otp-slot').map((slot) => [slot.get('data-index'), slot.get('data-active')]),
      [
        ['0', 'false'],
        ['1', 'false'],
        ['2', 'false'],
        ['3', 'false'],
        ['4', 'false'],
        ['5', 'false'],
      ],
    )
  })

  it('renders no child of its own in a slot or separator, so the HTML holds no copy of the code', async () => {
    let html = await renderToString(sixSlots({ defaultValue: '4821' }))

    assert.equal(/data-slot="input-otp-slot"[^>]*>[^<]/.test(html), false)
    assert.equal(/data-slot="input-otp-separator"[^>]*><(?!\/div)/.test(html), false)
  })

  it("keeps your box's class and the attributes of your groups and slots", async () => {
    let html = await renderToString(
      <inputOTP.Context maxLength={2}>
        <div class="centered" mix={inputOTP.root()}>
          <input mix={inputOTP.input()} />
          <div style="margin: 0" class="wide" data-test="group" mix={inputOTP.group()}>
            <div aria-invalid={true} mix={inputOTP.slot(0)} />
            <div mix={inputOTP.slot(1)} />
          </div>
        </div>
      </inputOTP.Context>,
    )
    let root = attributes(html, 'slot:input-otp')
    let group = attributes(html, 'slot:input-otp-group')

    assert.ok(root.get('class')?.split(' ').includes('centered'), root.get('class'))
    assert.equal(group.get('aria-hidden'), 'true')
    assert.equal(group.get('style'), 'margin: 0')
    assert.ok(group.get('class')?.split(' ').includes('wide'), group.get('class'))
    assert.equal(group.get('data-test'), 'group')
    assert.equal(attributes(html, 'slot:input-otp-slot').get('aria-invalid'), 'true')
    assert.equal(slots(html, 'input-otp-slot').length, 2)
  })
})

describe('sanitizeOTP', () => {
  it('drops the characters the pattern refuses, one by one, and caps the length', () => {
    assert.equal(sanitizeOTP('123-456', { pattern: REGEXP_ONLY_DIGITS, maxLength: 6 }), '123456')
    assert.equal(sanitizeOTP(' 12 34 56 78 ', { pattern: REGEXP_ONLY_DIGITS, maxLength: 6 }), '123456')
    assert.equal(sanitizeOTP('ab-12-CD', { pattern: REGEXP_ONLY_DIGITS_AND_CHARS, maxLength: 8 }), 'ab12CD')
    assert.equal(sanitizeOTP('a1b2', { pattern: REGEXP_ONLY_CHARS, maxLength: 4 }), 'ab')
  })

  it('keeps leading zeroes and every character without a pattern', () => {
    assert.equal(sanitizeOTP('007', { maxLength: 6 }), '007')
    assert.equal(sanitizeOTP('a-b c', { maxLength: 6 }), 'a-b c')
  })

  it('reads full-width digits from an input method as the digits they show', () => {
    assert.equal(sanitizeOTP('１２３４５６', { pattern: REGEXP_ONLY_DIGITS, maxLength: 6 }), '123456')
  })
})
