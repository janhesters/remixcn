// RemixCN Switch examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md

// Switch examples, after shadcn's Base UI switch demos. They need no
// JavaScript except the controlled switch, which shows its owner's state.
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldTitle,
} from '#remixcn/ui/field.tsx'
import { label } from '#remixcn/ui/label.tsx'
import { Switch } from '#remixcn/ui/switch.tsx'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`

const styles = {
  row: css({ display: 'flex', alignItems: 'center', gap: space(2), minWidth: 0 }),
  // Widths of shadcn's demos, which shrink with a narrow screen.
  wide: css({ width: 'min(100%, 24rem)' }),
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
      <Switch id="airplane-mode" name="airplane" />
      <label for="airplane-mode" mix={label()}>
        Airplane Mode
      </label>
    </div>
  )
}

/** A label and a description before the switch, which it points at. */
export function SwitchWithDescription() {
  return () => (
    <Field orientation="horizontal" mix={styles.wide}>
      <FieldContent>
        <FieldLabel for="switch-focus-mode">Share across devices</FieldLabel>
        <FieldDescription id="switch-focus-mode-description">
          Focus is shared across devices, and turns off when you leave the app.
        </FieldDescription>
      </FieldContent>
      <Switch id="switch-focus-mode" name="focus" aria-describedby="switch-focus-mode-description" />
    </Field>
  )
}

/** Switches in choice cards: the whole card is the label. */
export function SwitchChoiceCard() {
  return () => (
    <FieldGroup mix={styles.wide}>
      <FieldLabel for="switch-share">
        <Field orientation="horizontal">
          <FieldContent>
            <FieldTitle id="switch-share-title">Share across devices</FieldTitle>
            <FieldDescription id="switch-share-description">
              Focus is shared across devices, and turns off when you leave the app.
            </FieldDescription>
          </FieldContent>
          <Switch
            id="switch-share"
            name="share"
            aria-labelledby="switch-share-title"
            aria-describedby="switch-share-description"
          />
        </Field>
      </FieldLabel>
      <FieldLabel for="switch-notifications">
        <Field orientation="horizontal">
          <FieldContent>
            <FieldTitle id="switch-notifications-title">Enable notifications</FieldTitle>
            <FieldDescription id="switch-notifications-description">
              Receive notifications when focus mode is enabled or disabled.
            </FieldDescription>
          </FieldContent>
          <Switch
            id="switch-notifications"
            name="notifications"
            defaultChecked
            aria-labelledby="switch-notifications-title"
            aria-describedby="switch-notifications-description"
          />
        </Field>
      </FieldLabel>
    </FieldGroup>
  )
}

/** A disabled switch in a disabled field, which the form leaves out. */
export function SwitchDisabled() {
  return () => (
    <Field orientation="horizontal" disabled mix={styles.fit}>
      <Switch id="switch-disabled-unchecked" disabled />
      <FieldLabel for="switch-disabled-unchecked">Disabled</FieldLabel>
    </Field>
  )
}

/** An invalid switch in an invalid field, with its error message, so color isn't the only sign. */
export function SwitchInvalid() {
  return () => (
    <Field orientation="horizontal" invalid mix={styles.wide}>
      <FieldContent>
        <FieldLabel for="switch-terms">Accept terms and conditions</FieldLabel>
        <FieldError id="switch-terms-error">You must accept the terms and conditions to continue.</FieldError>
      </FieldContent>
      <Switch id="switch-terms" name="terms" required aria-invalid="true" aria-describedby="switch-terms-error" />
    </Field>
  )
}

/** The small and the default size. */
export function SwitchSizes() {
  return () => (
    <FieldGroup mix={styles.narrow}>
      <Field orientation="horizontal">
        <Switch id="switch-size-sm" size="sm" />
        <FieldLabel for="switch-size-sm">Small</FieldLabel>
      </Field>
      <Field orientation="horizontal">
        <Switch id="switch-size-default" size="default" />
        <FieldLabel for="switch-size-default">Default</FieldLabel>
      </Field>
    </FieldGroup>
  )
}

/** The described switch in right-to-left text, in Arabic. */
export function SwitchRtl() {
  return () => (
    <Field orientation="horizontal" dir="rtl" lang="ar" mix={styles.wide}>
      <FieldContent>
        <FieldLabel for="switch-focus-mode-rtl">المشاركة عبر الأجهزة</FieldLabel>
        <FieldDescription id="switch-focus-mode-rtl-description">
          يتم مشاركة التركيز عبر الأجهزة، ويتم إيقاف تشغيله عند مغادرة التطبيق.
        </FieldDescription>
      </FieldContent>
      <Switch id="switch-focus-mode-rtl" name="focus" aria-describedby="switch-focus-mode-rtl-description" />
    </Field>
  )
}

/** A switch that starts on, before its label. */
export function SwitchWithLabel() {
  return () => (
    <Field orientation="horizontal" mix={styles.fit}>
      <Switch id="bluetooth" defaultChecked />
      <FieldLabel for="bluetooth">Bluetooth</FieldLabel>
    </Field>
  )
}

/** A switch the island controls: it reads each change and renders the state it keeps. */
export const SwitchControlled = clientEntry(
  import.meta.url,
  function SwitchControlled(handle: Handle<{ initiallyOn: boolean }>) {
    let enabled = handle.props.initiallyOn

    return () => (
      <FieldGroup mix={styles.wide}>
        <Field orientation="horizontal">
          <Switch
            id="autopay-controlled"
            checked={enabled}
            mix={on('change', (event) => {
              enabled = event.currentTarget.checked
              void handle.update()
            })}
          />
          <FieldLabel for="autopay-controlled">Pay invoices automatically</FieldLabel>
        </Field>
        <p role="status" mix={styles.status}>
          Automatic payment is {enabled ? 'on' : 'off'}.
        </p>
      </FieldGroup>
    )
  },
)
