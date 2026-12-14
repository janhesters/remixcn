// Client entries of the Input Group and Input OTP fixture page: the theme
// panels, right-to-left text and the overrides compose the components with
// ids of their own, and hydrate, so their codes run. The registry examples
// use fixed ids, so the page can't show them twice.
import { clientEntry, css, ref } from 'remix/component'
import type { Handle, Props } from 'remix/component'

import { field, FieldError } from '#remixcn/ui/field.tsx'
import { inputGroup } from '#remixcn/ui/input-group.tsx'
import { inputOTP, REGEXP_ONLY_DIGITS } from '#remixcn/ui/input-otp.tsx'
import type { InputOTPInputOptions } from '#remixcn/ui/input-otp.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { Spinner } from '#remixcn/ui/spinner.tsx'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const panelStyles = css({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr)',
  gap: space(5),
  alignContent: 'start',
  padding: space(6),
  border: '1px solid var(--border)',
  borderRadius: 'var(--radius-xl)',
  '& > h3': { margin: 0, fontSize: 'var(--text-base)', fontWeight: 600 },
  '@media (max-width: 40rem)': { padding: space(4) },
})
const narrowStyles = css({ maxWidth: '16rem' })
// The count takes the free room, so the button ends the line.
const fillStyles = css({ flexGrow: 1 })

// Renders a run of slots from a component of its own, as an app may, so the
// page's reflow test covers slots a group doesn't hold directly.
function SlotRun(handle: Handle<{ from: number; count: number }>) {
  return () => (
    <>
      {Array.from({ length: handle.props.count }, (_, offset) => (
        <div key={offset} mix={inputOTP.slot(handle.props.from + offset)} />
      ))}
    </>
  )
}

function SixDigits() {
  return () => (
    <>
      <div mix={inputOTP.group()}>
        <SlotRun from={0} count={3} />
      </div>
      <div mix={inputOTP.separator()} />
      <div mix={inputOTP.group()}>
        <SlotRun from={3} count={3} />
      </div>
    </>
  )
}

interface CodeProps {
  defaultValue?: string
  /** The input's own attributes, its id and name among them. */
  input: Props<'input'>
  /** A class for the box around the slots. */
  rootClass?: string
  options?: InputOTPInputOptions
}

/** A six-digit code with the input's attributes the caller writes. */
function Code(handle: Handle<CodeProps>) {
  return () => {
    let { defaultValue, input, rootClass, options } = handle.props
    return (
      <inputOTP.Context maxLength={6} defaultValue={defaultValue}>
        <div class={rootClass} mix={inputOTP.root()}>
          <input {...input} mix={inputOTP.input(options)} />
          <SixDigits />
        </div>
      </inputOTP.Context>
    )
  }
}

/** The same parts in one theme, with ids of their own. */
export const ThemePanel = clientEntry(
  import.meta.url,
  function ThemePanel(handle: Handle<{ theme: 'light' | 'dark' }>) {
    return () => {
      let { theme } = handle.props
      let id = (name: string) => `${theme}-${name}`

      return (
        <div data-theme={theme} data-panel={theme} mix={panelStyles}>
          <h3>{theme === 'light' ? 'Light' : 'Dark'}</h3>
          <div mix={field.group()}>
            <div mix={field()}>
              <label for={id('website')} mix={field.label()}>
                Website
              </label>
              <div mix={inputGroup()}>
                <div mix={inputGroup.addon()}>
                  <span mix={inputGroup.text()}>https://</span>
                </div>
                <input id={id('website')} placeholder="acme.example" mix={inputGroup.control()} />
                <div mix={inputGroup.addon({ align: 'inline-end' })}>
                  <button mix={inputGroup.button({ variant: 'secondary' })}>Check</button>
                </div>
              </div>
            </div>
            <div mix={field({ invalid: true })}>
              <label for={id('amount')} mix={field.label()}>
                Amount
              </label>
              <div mix={inputGroup()}>
                <input
                  id={id('amount')}
                  defaultValue="-20"
                  aria-invalid={true}
                  aria-describedby={id('amount-error')}
                  mix={inputGroup.control()}
                />
                <div mix={inputGroup.addon()}>
                  <span mix={inputGroup.text()}>CHF</span>
                </div>
              </div>
              <FieldError id={id('amount-error')} errors={[{ message: 'Enter an amount above zero.' }]} />
            </div>
            <div mix={field()}>
              <label for={id('note')} mix={field.label()}>
                Note
              </label>
              <div mix={inputGroup()}>
                <textarea id={id('note')} placeholder="Thanks for your order." mix={inputGroup.control()} />
                <div mix={inputGroup.addon({ align: 'block-end' })}>
                  <span mix={[inputGroup.text(), fillStyles]}>0/280</span>
                  <button mix={inputGroup.button({ variant: 'default', size: 'sm' })}>Send</button>
                </div>
              </div>
            </div>
            <div mix={field({ disabled: true })}>
              <label for={id('loading')} mix={field.label()}>
                Company
              </label>
              <div data-disabled="true" mix={inputGroup()}>
                <input id={id('loading')} defaultValue="Acme Labs" disabled mix={inputGroup.control()} />
                <div mix={inputGroup.addon({ align: 'inline-end' })}>
                  <Spinner label="Checking" />
                </div>
              </div>
            </div>
            <div mix={field()}>
              <label for={id('code')} mix={field.label()}>
                Verification code
              </label>
              <Code defaultValue="0427" input={{ id: id('code'), pattern: REGEXP_ONLY_DIGITS }} />
            </div>
            <div mix={field({ invalid: true })}>
              <label for={id('code-invalid')} mix={field.label()}>
                Expired code
              </label>
              <Code
                defaultValue="000000"
                input={{
                  id: id('code-invalid'),
                  'aria-invalid': true,
                  'aria-describedby': id('code-invalid-error'),
                }}
              />
              <FieldError id={id('code-invalid-error')} errors={[{ message: 'That code expired.' }]} />
            </div>
            <div mix={field({ disabled: true })}>
              <label for={id('code-disabled')} mix={field.label()}>
                Used code
              </label>
              <Code defaultValue="123456" input={{ id: id('code-disabled'), disabled: true }} />
            </div>
          </div>
        </div>
      )
    }
  },
)

/** Arabic labels: addons and slots follow the text direction. */
export const RightToLeft = clientEntry(import.meta.url, function RightToLeft() {
  return () => (
    <div dir="rtl" lang="ar" mix={panelStyles}>
      <h3>حقول</h3>
      <div mix={field.group()}>
        <div mix={field()}>
          <label for="rtl-search" mix={field.label()}>
            بحث
          </label>
          <div mix={inputGroup()}>
            <input id="rtl-search" placeholder="بحث..." mix={inputGroup.control()} />
            <div mix={inputGroup.addon()}>
              <span mix={inputGroup.text()}>الفواتير</span>
            </div>
            <div mix={inputGroup.addon({ align: 'inline-end' })}>١٢ نتيجة</div>
          </div>
        </div>
        <div mix={field()}>
          <label for="rtl-comment" mix={field.label()}>
            تعليق
          </label>
          <div mix={inputGroup()}>
            <textarea id="rtl-comment" placeholder="اكتب تعليقًا..." mix={inputGroup.control()} />
            <div mix={inputGroup.addon({ align: 'block-end' })}>
              <span mix={[inputGroup.text(), fillStyles]}>٠/٢٨٠</span>
              <button mix={inputGroup.button({ variant: 'default', size: 'sm' })}>نشر</button>
            </div>
          </div>
        </div>
        <div mix={field()}>
          <label for="rtl-code" mix={field.label()}>
            رمز التحقق
          </label>
          <Code defaultValue="123" input={{ id: 'rtl-code', pattern: REGEXP_ONLY_DIGITS }} />
        </div>
      </div>
    </div>
  )
})

/** Tokens in @layer app, a class on the box around the slots, and a narrow container. */
export const Overrides = clientEntry(import.meta.url, function Overrides() {
  return () => (
    <div mix={panelStyles}>
      <h3>Overrides</h3>
      <div class="brand" mix={field.group()}>
        <div mix={field()}>
          <label for="override-brand-search" mix={field.label()}>
            Brand ring
          </label>
          <div mix={inputGroup()}>
            <input id="override-brand-search" placeholder="--ring in @layer app" mix={inputGroup.control()} />
            <div mix={inputGroup.addon({ align: 'inline-end' })}>
              <button mix={inputGroup.button({ variant: 'default' })}>Go</button>
            </div>
          </div>
        </div>
        <div mix={field()}>
          <label for="override-brand-code" mix={field.label()}>
            Centered code
          </label>
          <Code rootClass="centered" input={{ id: 'override-brand-code' }} />
        </div>
      </div>
      <div mix={narrowStyles}>
        <div mix={field()}>
          <label for="override-narrow" mix={field.label()}>
            accounts-receivable@example.com
          </label>
          <div mix={inputGroup()}>
            <div mix={inputGroup.addon()}>
              <span mix={inputGroup.text()}>Forward to</span>
            </div>
            <input id="override-narrow" aria-describedby="override-narrow-hint" mix={inputGroup.control()} />
            <div mix={inputGroup.addon({ align: 'inline-end' })}>
              <button mix={inputGroup.button({ variant: 'secondary' })}>Verify</button>
            </div>
          </div>
          <p id="override-narrow-hint" mix={field.description()}>
            The parts wrap inside 16rem.
          </p>
        </div>
      </div>
    </div>
  )
})

const badgeSize = 24
const badgeGap = 8
// Hugs the slots and scrolls sideways, so the room beside them isn't free.
const tightStyles = css({ width: 'fit-content', maxWidth: '100%', padding: space(1), overflowX: 'auto' })

/**
 * Stands in for a password manager's extension, without one: the first
 * focus of a one-time-code input inside it adds a badge on top of the page,
 * 8px inside the input's right edge and centered, and the badge follows the
 * input as it resizes or moves, as LastPass's and 1Password's do.
 */
function simulateBadges(container: HTMLElement, signal: AbortSignal) {
  let badges = new Map<HTMLInputElement, HTMLElement>()

  function place(input: HTMLInputElement, badge: HTMLElement) {
    let rect = input.getBoundingClientRect()
    badge.style.left = `${rect.right + window.scrollX - badgeGap - badgeSize}px`
    badge.style.top = `${rect.top + window.scrollY + (rect.height - badgeSize) / 2}px`
  }
  function placeAll() {
    for (let [input, badge] of badges) place(input, badge)
  }

  let resized = new ResizeObserver(placeAll)
  container.addEventListener(
    'focusin',
    (event) => {
      let input = event.target
      if (
        !(input instanceof HTMLInputElement) ||
        input.getAttribute('autocomplete') !== 'one-time-code' ||
        badges.has(input)
      )
        return
      let badge = document.createElement('div')
      badge.dataset.simulatedBadge = input.id
      badge.setAttribute('aria-hidden', 'true')
      Object.assign(badge.style, {
        position: 'absolute',
        zIndex: '2147483646',
        width: `${badgeSize}px`,
        height: `${badgeSize}px`,
        borderRadius: '6px',
        background: '#c8102e',
        boxShadow: '0 0 0 2px #ffffff',
      })
      document.body.append(badge)
      badges.set(input, badge)
      resized.observe(input)
      place(input, badge)
    },
    { signal },
  )
  window.addEventListener('resize', placeAll, { signal })
  window.addEventListener('scroll', placeAll, { capture: true, signal })
  signal.addEventListener(
    'abort',
    () => {
      resized.disconnect()
      for (let badge of badges.values()) badge.remove()
    },
    { once: true },
  )
}

/** Codes under a simulated password manager: with room beside them, in a tight container, and with the strategy off. */
export const PasswordManager = clientEntry(import.meta.url, function PasswordManager() {
  return () => (
    <form
      action="/echo"
      method="post"
      data-password-manager=""
      mix={[panelStyles, ref((node, signal) => simulateBadges(node, signal))]}
    >
      <h3>Password manager</h3>
      <div mix={field.group()}>
        <div mix={field()}>
          <label for="badge-room" mix={field.label()}>
            Code with room beside it
          </label>
          <Code input={{ id: 'badge-room', name: 'room', pattern: REGEXP_ONLY_DIGITS }} />
        </div>
        <div mix={field()}>
          <label for="badge-tight" mix={field.label()}>
            Code in a tight container
          </label>
          <div data-tight="" mix={tightStyles}>
            <Code input={{ id: 'badge-tight', name: 'tight', pattern: REGEXP_ONLY_DIGITS }} />
          </div>
        </div>
        <div mix={field()}>
          <label for="badge-off" mix={field.label()}>
            Code with the strategy off
          </label>
          <Code
            input={{ id: 'badge-off', name: 'off', pattern: REGEXP_ONLY_DIGITS }}
            options={{ pushPasswordManagerStrategy: 'none' }}
          />
        </div>
      </div>
      <div>
        <button type="submit" mix={button()}>
          Send codes
        </button>
      </div>
    </form>
  )
})

/** The ticket's composition: the input and a group straight inside the Context, without inputOTP.root(). */
export const WithoutRoot = clientEntry(import.meta.url, function WithoutRoot() {
  return () => (
    <form action="/echo" method="post" data-without-root="" mix={panelStyles}>
      <h3>Without a root</h3>
      <label for="rootless-code">Verification code</label>
      <inputOTP.Context maxLength={6}>
        <input id="rootless-code" name="code" autocomplete="one-time-code" mix={inputOTP.input()} />
        <div mix={inputOTP.group()}>
          {[0, 1, 2].map((index) => (
            <div key={index} mix={inputOTP.slot(index)} />
          ))}
        </div>
      </inputOTP.Context>
      <div>
        <button type="submit" mix={button()}>
          Verify
        </button>
      </div>
    </form>
  )
})
