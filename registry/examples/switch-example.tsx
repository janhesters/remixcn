// RemixCN Switch examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md

// Switch examples, after shadcn's Base UI switch demos. They need no
// JavaScript except the controlled switch, which shows its owner's state.
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { field, FieldError } from '#remixcn/ui/field.tsx'
import { label } from '#remixcn/ui/label.tsx'
import { switchControl } from '#remixcn/ui/switch.tsx'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`

const styles = {
  row: css({ display: 'flex', alignItems: 'center', gap: space(2), minWidth: 0 }),
  // Widths of shadcn's demos, which shrink with a narrow screen.
  wide: css({ width: '24rem', maxWidth: '100%' }),
  cards: css({ maxWidth: '24rem', marginInline: 'auto' }),
  narrow: css({ width: 'min(100%, 10rem)' }),
  fit: css({ width: 'fit-content', maxWidth: '100%' }),
  status: css({
    margin: 0,
    fontSize: 'var(--text-sm)',
    lineHeight: 'var(--text-sm--line-height)',
    color: 'var(--muted-foreground)',
  }),
}

/** A switch with its label. */
export function SwitchBasic() {
  return () => (
    <div mix={styles.row}>
      <input type="checkbox" role="switch" id="airplane-mode" name="airplane" mix={switchControl()} />
      <label for="airplane-mode" mix={label()}>
        Airplane Mode
      </label>
    </div>
  )
}

/** A label and a description before the switch, which it points at. */
export function SwitchWithDescription() {
  return () => (
    <div mix={[field({ orientation: 'horizontal' }), styles.wide]}>
      <div mix={field.content()}>
        <label for="switch-focus-mode" mix={field.label()}>
          Share across devices
        </label>
        <p id="switch-focus-mode-description" mix={field.description()}>
          Focus is shared across devices, and turns off when you leave the app.
        </p>
      </div>
      <input
        type="checkbox"
        role="switch"
        id="switch-focus-mode"
        name="focus"
        aria-describedby="switch-focus-mode-description"
        mix={switchControl()}
      />
    </div>
  )
}

/** Switches in choice cards: the whole card is the label. */
export function SwitchChoiceCard() {
  return () => (
    <div mix={[field.group(), styles.cards]}>
      <label for="switch-share" mix={field.label()}>
        <div mix={field({ orientation: 'horizontal' })}>
          <div mix={field.content()}>
            <div id="switch-share-title" mix={field.title()}>
              Share across devices
            </div>
            <p id="switch-share-description" mix={field.description()}>
              Focus is shared across devices, and turns off when you leave the app.
            </p>
          </div>
          <input
            type="checkbox"
            role="switch"
            id="switch-share"
            name="share"
            aria-labelledby="switch-share-title"
            aria-describedby="switch-share-description"
            mix={switchControl()}
          />
        </div>
      </label>
      <label for="switch-notifications" mix={field.label()}>
        <div mix={field({ orientation: 'horizontal' })}>
          <div mix={field.content()}>
            <div id="switch-notifications-title" mix={field.title()}>
              Enable notifications
            </div>
            <p id="switch-notifications-description" mix={field.description()}>
              Receive notifications when focus mode is enabled or disabled.
            </p>
          </div>
          <input
            type="checkbox"
            role="switch"
            id="switch-notifications"
            name="notifications"
            defaultChecked
            aria-labelledby="switch-notifications-title"
            aria-describedby="switch-notifications-description"
            mix={switchControl()}
          />
        </div>
      </label>
    </div>
  )
}

/** A disabled switch in a disabled field, which the form leaves out. */
export function SwitchDisabled() {
  return () => (
    <div mix={[field({ orientation: 'horizontal', disabled: true }), styles.fit]}>
      <input type="checkbox" role="switch" id="switch-disabled-unchecked" disabled mix={switchControl()} />
      <label for="switch-disabled-unchecked" mix={field.label()}>
        Disabled
      </label>
    </div>
  )
}

/** An invalid switch in an invalid field, with its error message, so color isn't the only sign. */
export function SwitchInvalid() {
  return () => (
    <div mix={[field({ orientation: 'horizontal', invalid: true }), styles.wide]}>
      <div mix={field.content()}>
        <label for="switch-terms" mix={field.label()}>
          Accept terms and conditions
        </label>
        <FieldError id="switch-terms-error">You must accept the terms and conditions to continue.</FieldError>
      </div>
      <input
        type="checkbox"
        role="switch"
        id="switch-terms"
        name="terms"
        required
        aria-invalid="true"
        aria-describedby="switch-terms-error"
        mix={switchControl()}
      />
    </div>
  )
}

/** The small and the default size. */
export function SwitchSizes() {
  return () => (
    <div mix={[field.group(), styles.narrow]}>
      <div mix={field({ orientation: 'horizontal' })}>
        <input type="checkbox" role="switch" id="switch-size-sm" mix={switchControl({ size: 'sm' })} />
        <label for="switch-size-sm" mix={field.label()}>
          Small
        </label>
      </div>
      <div mix={field({ orientation: 'horizontal' })}>
        <input type="checkbox" role="switch" id="switch-size-default" mix={switchControl({ size: 'default' })} />
        <label for="switch-size-default" mix={field.label()}>
          Default
        </label>
      </div>
    </div>
  )
}

/** The described switch in right-to-left text, in Arabic. */
export function SwitchRtl(handle: Handle<{ language?: 'ar' | 'he' | 'en' }>) {
  let translations = {
    ar: {
      label: 'المشاركة عبر الأجهزة',
      description: 'يتم مشاركة التركيز عبر الأجهزة، ويتم إيقاف تشغيله عند مغادرة التطبيق.',
    },
    he: {
      label: 'שיתוף בין מכשירים',
      description: 'המיקוד משותף בין מכשירים, וכבה כשאתה עוזב את האפליקציה.',
    },
    en: {
      label: 'Share across devices',
      description: 'Focus is shared across devices, and turns off when you leave the app.',
    },
  }

  return () => {
    let { language = 'ar' } = handle.props
    let text = translations[language]

    return (
      <div
        dir={language === 'en' ? 'ltr' : 'rtl'}
        lang={language}
        mix={[field({ orientation: 'horizontal' }), styles.wide]}
      >
        <div mix={field.content()}>
          <label for="switch-focus-mode-rtl" mix={field.label()}>
            {text.label}
          </label>
          <p id="switch-focus-mode-rtl-description" mix={field.description()}>
            {text.description}
          </p>
        </div>
        <input
          type="checkbox"
          role="switch"
          id="switch-focus-mode-rtl"
          name="focus"
          aria-describedby="switch-focus-mode-rtl-description"
          mix={switchControl()}
        />
      </div>
    )
  }
}

/** A switch that starts on, before its label. */
export function SwitchWithLabel() {
  return () => (
    <div mix={[field({ orientation: 'horizontal' }), styles.fit]}>
      <input type="checkbox" role="switch" id="bluetooth" defaultChecked mix={switchControl()} />
      <label for="bluetooth" mix={field.label()}>
        Bluetooth
      </label>
    </div>
  )
}

/** A switch the island controls: it reads each change and renders the state it keeps. */
export const SwitchControlled = clientEntry(
  import.meta.url,
  function SwitchControlled(handle: Handle<{ initiallyOn: boolean }>) {
    let enabled = handle.props.initiallyOn

    return () => (
      <div mix={[field.group(), styles.cards]}>
        <div mix={field({ orientation: 'horizontal' })}>
          <input
            type="checkbox"
            role="switch"
            id="autopay-controlled"
            checked={enabled}
            mix={[
              switchControl(),
              on('change', (event) => {
                enabled = event.currentTarget.checked
                void handle.update()
              }),
            ]}
          />
          <label for="autopay-controlled" mix={field.label()}>
            Pay invoices automatically
          </label>
        </div>
        <p role="status" mix={styles.status}>
          Automatic payment is {enabled ? 'on' : 'off'}.
        </p>
      </div>
    )
  },
)
