// RemixCN Field: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { Fragment } from 'remix/component'
import type { Handle, Props, RemixNode } from 'remix/component'

import { field } from '#remixcn/lib/field-mixins.ts'
import { readsAsFieldPart } from '#remixcn/lib/field-wiring.tsx'
import { CircleAlertIcon } from '#remixcn/lib/icons.tsx'

export { field } from '#remixcn/lib/field-mixins.ts'
export type {
  FieldLegendOptions,
  FieldLegendVariant,
  FieldOptions,
  FieldOrientation,
} from '#remixcn/lib/field-mixins.ts'
export type { FieldContextProps } from '#remixcn/lib/field-wiring.tsx'

/** One validation issue, such as one of a Standard Schema result's issues. */
export type FieldErrorEntry = { message?: string | null } | null | undefined

/** The trimmed, nonempty messages of the errors, once each, in the order they first appear. */
export function fieldErrorMessages(errors?: ReadonlyArray<FieldErrorEntry>): string[] {
  let messages = (errors ?? []).map((error) => error?.message?.trim())
  return [...new Set(messages.filter((message): message is string => Boolean(message)))]
}

/**
 * Joins the ids of the descriptions and errors that are shown, once each,
 * for aria-describedby. Pass false for one that isn't shown. Without ids it
 * returns undefined, so the attribute goes away and never points at a
 * message that is gone.
 */
export function describedBy(...ids: Array<string | false | null | undefined>): string | undefined {
  let present = ids.map((id) => (typeof id === 'string' ? id.trim() : '')).filter(Boolean)
  return [...new Set(present)].join(' ') || undefined
}

export interface FieldErrorProps extends Omit<Props<'div'>, 'role'> {
  /**
   * Validation issues, such as [{ message }]. It shows their messages,
   * trimmed and once each: one as text, several as a list. Children that
   * hold text show instead.
   */
  errors?: ReadonlyArray<FieldErrorEntry>
}

// Children count as content when they hold text. Empty elements and
// fragments don't, however deep, so <span> </span> renders no empty alert. A
// component counts, since its text is unknown until it renders.
function hasContent(node: RemixNode): boolean {
  if (Array.isArray(node)) return node.some(hasContent)
  if (typeof node === 'string') return node.trim() !== ''
  if (node == null || typeof node === 'boolean') return false
  if (typeof node === 'object' && (typeof node.type === 'string' || node.type === Fragment)) {
    return hasContent(node.props.children as RemixNode)
  }
  return true
}

function shows({ children, errors }: { children?: RemixNode; errors?: ReadonlyArray<FieldErrorEntry> }) {
  return hasContent(children) || fieldErrorMessages(errors).length > 0
}

/**
 * Renders field.error() on a `<div>` from a list of issues, with an icon:
 * one message as text, several as a list, or nothing when there is no
 * message, so an empty alert never renders. Give it an id the control's
 * aria-describedby names with describedBy(), which drops the id once the
 * error is gone. Inside field.Context, the Context links it.
 */
export function FieldError(handle: Handle<FieldErrorProps>) {
  return () => {
    let { children, errors, mix, ...props } = handle.props
    let custom = hasContent(children)
    let messages = custom ? [] : fieldErrorMessages(errors)
    if (!custom && messages.length === 0) return null

    return (
      <div {...props} mix={[field.error(), mix]}>
        <CircleAlertIcon />
        {custom ? (
          <div>{children}</div>
        ) : messages.length === 1 ? (
          <span>{messages[0]}</span>
        ) : (
          <ul>
            {messages.map((message) => (
              <li key={message}>{message}</li>
            ))}
          </ul>
        )}
      </div>
    )
  }
}

readsAsFieldPart(FieldError, (props) => (shows(props as FieldErrorProps) ? { kind: 'error', tag: 'div' } : undefined))
