// RemixCN Button examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn) and Base UI (MIT, Copyright (c) 2019 Material-UI SAS).
// Icon paths from Lucide 0.474.0 (ISC, Copyright (c) Lucide Contributors 2022).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { Icon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { mirrorInRtl } from '#remixcn/lib/styles.ts'
import { button, buttonSizes, buttonVariantNames } from '#remixcn/ui/button.tsx'
import { buttonGroup } from '#remixcn/ui/button-group.tsx'
import { menu } from '#remixcn/ui/dropdown-menu.tsx'
import { Spinner } from '#remixcn/ui/spinner.tsx'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const rowStyles = css({ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: space(2) })
const stackStyles = css({ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: space(4) })
const hintStyles = css({
  margin: 0,
  color: 'var(--muted-foreground)',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
})

export function ArrowRightIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </Icon>
  )
}

export function PlusIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </Icon>
  )
}

export function TrashIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M3 6h18" />
      <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
      <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
    </Icon>
  )
}

export function SaveIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" />
      <path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7" />
      <path d="M7 3v4a1 1 0 0 0 1 1h7" />
    </Icon>
  )
}

/** An open ring that the loading example turns. */
export function LoaderIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M21 12a9 9 0 1 1-6.219-8.56" />
    </Icon>
  )
}

function ArrowUpIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="m5 12 7-7 7 7" />
      <path d="M12 19V5" />
    </Icon>
  )
}

function ArrowUpRightIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M7 7h10v10" />
      <path d="M7 17 17 7" />
    </Icon>
  )
}

function CircleFadingArrowUpIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M12 2a10 10 0 0 1 7.38 16.75" />
      <path d="m16 12-4-4-4 4" />
      <path d="M12 16V8" />
      <path d="M2.5 8.875a10 10 0 0 0-.5 3" />
      <path d="M2.83 16a10 10 0 0 0 2.43 3.4" />
      <path d="M4.636 5.235a10 10 0 0 1 .891-.857" />
      <path d="M8.644 21.42a10 10 0 0 0 7.631-.38" />
    </Icon>
  )
}

function GitBranchIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <line x1="6" x2="6" y1="3" y2="15" />
      <circle cx="18" cy="6" r="3" />
      <circle cx="6" cy="18" r="3" />
      <path d="M18 9a9 9 0 0 1-9 9" />
    </Icon>
  )
}

function GitForkIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <circle cx="12" cy="18" r="3" />
      <circle cx="6" cy="6" r="3" />
      <circle cx="18" cy="6" r="3" />
      <path d="M18 9v2c0 .6-.4 1-1 1H7c-.6 0-1-.4-1-1V9" />
      <path d="M12 12v3" />
    </Icon>
  )
}

function ArrowLeftIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="m12 19-7-7 7-7" />
      <path d="M19 12H5" />
    </Icon>
  )
}

function EllipsisIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <circle cx="12" cy="12" r="1" />
      <circle cx="19" cy="12" r="1" />
      <circle cx="5" cy="12" r="1" />
    </Icon>
  )
}

function MailCheckIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M22 13V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h8" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      <path d="m16 19 2 2 4-4" />
    </Icon>
  )
}

function ArchiveIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <rect width="20" height="5" x="2" y="3" rx="1" />
      <path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8" />
      <path d="M10 12h4" />
    </Icon>
  )
}

function ClockIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </Icon>
  )
}

function CalendarPlusIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M8 2v4" />
      <path d="M16 2v4" />
      <path d="M21 13V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8" />
      <path d="M3 10h18" />
      <path d="M16 19h6" />
      <path d="M19 16v6" />
    </Icon>
  )
}

function ListFilterIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M3 6h18" />
      <path d="M7 12h10" />
      <path d="M10 18h4" />
    </Icon>
  )
}

function TagIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z" />
      <circle cx="7.5" cy="7.5" r=".5" fill="currentColor" />
    </Icon>
  )
}

function Trash2Icon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M3 6h18" />
      <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
      <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
      <line x1="10" x2="10" y1="11" y2="17" />
      <line x1="14" x2="14" y1="11" y2="17" />
    </Icon>
  )
}

const demoRowStyles = css({ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: space(2) })
const sizeStyles = css({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: space(8),
  '@media (min-width: 40rem)': { flexDirection: 'row' },
})
const sizePairStyles = css({ display: 'flex', alignItems: 'flex-start', gap: space(2) })
const pairStyles = css({ display: 'flex', flexWrap: 'wrap', gap: space(2) })
const roundStyles = css({ borderRadius: '9999px' })
const hiddenOnPhoneStyles = css({ display: 'none', '@media (min-width: 40rem)': { display: 'flex' } })
const menuStyles = css({ width: space(40) })

/** An outline button beside an icon button. */
export function ButtonDemo() {
  return () => (
    <div mix={demoRowStyles}>
      <button mix={button({ variant: 'outline' })}>Button</button>
      <button aria-label="Submit" mix={button({ variant: 'outline', size: 'icon' })}>
        <ArrowUpIcon />
      </button>
    </div>
  )
}

/** The size prop: extra small, small, default and large, each beside its icon size. */
export function ButtonSize() {
  let sizes = [
    ['xs', 'icon-xs', 'Extra Small'],
    ['sm', 'icon-sm', 'Small'],
    ['default', 'icon', 'Default'],
    ['lg', 'icon-lg', 'Large'],
  ] as const

  return () => (
    <div mix={sizeStyles}>
      {sizes.map(([size, iconSize, label]) => (
        <div key={size} mix={sizePairStyles}>
          <button mix={button({ variant: 'outline', size })}>{label}</button>
          <button aria-label="Submit" mix={button({ variant: 'outline', size: iconSize })}>
            <ArrowUpRightIcon />
          </button>
        </div>
      ))}
    </div>
  )
}

/** The default variant: a filled primary action. */
export function ButtonDefault() {
  return () => <button mix={button()}>Button</button>
}

/** The outline variant. */
export function ButtonOutline() {
  return () => <button mix={button({ variant: 'outline' })}>Outline</button>
}

/** The secondary variant. */
export function ButtonSecondary() {
  return () => <button mix={button({ variant: 'secondary' })}>Secondary</button>
}

/** The ghost variant, which shows a background only on hover. */
export function ButtonGhost() {
  return () => <button mix={button({ variant: 'ghost' })}>Ghost</button>
}

/** The destructive variant, for an action that deletes or can't be undone. */
export function ButtonDestructive() {
  return () => <button mix={button({ variant: 'destructive' })}>Destructive</button>
}

/** The link variant: a button that looks like a link. */
export function ButtonLink() {
  return () => <button mix={button({ variant: 'link' })}>Link</button>
}

/** An icon button. Its aria-label names the action, since no text shows. */
export function ButtonIcon() {
  return () => (
    <button aria-label="Upgrade" mix={button({ variant: 'outline', size: 'icon' })}>
      <CircleFadingArrowUpIcon />
    </button>
  )
}

/** Icons before and after the label. data-icon tightens the padding on that side. */
export function ButtonWithIcon() {
  return () => (
    <div mix={pairStyles}>
      <button mix={button({ variant: 'outline' })}>
        <GitBranchIcon data-icon="inline-start" /> New Branch
      </button>
      <button mix={button({ variant: 'outline' })}>
        Fork
        <GitForkIcon data-icon="inline-end" />
      </button>
    </div>
  )
}

/** A css() passed with mix rounds the corners all the way. */
export function ButtonRounded() {
  return () => (
    <div mix={pairStyles}>
      <button mix={[button(), roundStyles]}>Get Started</button>
      <button aria-label="Scroll to top" mix={[button({ variant: 'outline', size: 'icon' }), roundStyles]}>
        <ArrowUpIcon />
      </button>
    </div>
  )
}

/** A Spinner in a disabled button, before or after its label, which says what is pending. */
export function ButtonSpinner() {
  return () => (
    <div mix={pairStyles}>
      <button disabled mix={button({ variant: 'outline' })}>
        <Spinner decorative data-icon="inline-start" />
        Generating
      </button>
      <button disabled mix={button({ variant: 'secondary' })}>
        Downloading
        <Spinner decorative data-icon="inline-end" />
      </button>
    </div>
  )
}

/**
 * Buttons in a Button Group, with a menu of more actions behind the last
 * one. The back button shows from 40rem.
 */
export const ButtonInGroup = clientEntry(import.meta.url, function ButtonInGroup() {
  return () => (
    <div aria-label="Message actions" mix={buttonGroup()}>
      <div mix={[buttonGroup(), hiddenOnPhoneStyles]}>
        <button aria-label="Go Back" mix={button({ variant: 'outline', size: 'icon' })}>
          <ArrowLeftIcon />
        </button>
      </div>
      <div mix={buttonGroup()}>
        <button mix={button({ variant: 'outline' })}>Archive</button>
        <button mix={button({ variant: 'outline' })}>Report</button>
      </div>
      <div mix={buttonGroup()}>
        <button mix={button({ variant: 'outline' })}>Snooze</button>
        <menu.Context>
          <button aria-label="More Options" mix={[button({ variant: 'outline', size: 'icon' }), menu.trigger()]}>
            <EllipsisIcon />
          </button>
          <div mix={[menu.content({ align: 'end' }), menuStyles]}>
            <div mix={menu.group()}>
              <button mix={menu.item()}>
                <MailCheckIcon />
                Mark as Read
              </button>
              <button mix={menu.item()}>
                <ArchiveIcon />
                Archive
              </button>
            </div>
            <hr mix={menu.separator()} />
            <div mix={menu.group()}>
              <button mix={menu.item()}>
                <ClockIcon />
                Snooze
              </button>
              <button mix={menu.item()}>
                <CalendarPlusIcon />
                Add to Calendar
              </button>
              <button mix={menu.item()}>
                <ListFilterIcon />
                Add to List
              </button>
              <menu.Context>
                <button mix={menu.subTrigger()}>
                  <TagIcon />
                  Label As...
                </button>
                <div mix={menu.content()}>
                  <menu.RadioContext defaultValue="personal">
                    <div aria-label="Label" mix={menu.radioGroup()}>
                      <button mix={menu.radioItem({ value: 'personal' })}>Personal</button>
                      <button mix={menu.radioItem({ value: 'work' })}>Work</button>
                      <button mix={menu.radioItem({ value: 'other' })}>Other</button>
                    </div>
                  </menu.RadioContext>
                </div>
              </menu.Context>
            </div>
            <hr mix={menu.separator()} />
            <div mix={menu.group()}>
              <button mix={menu.item({ variant: 'destructive' })}>
                <Trash2Icon />
                Trash
              </button>
            </div>
          </div>
        </menu.Context>
      </div>
    </div>
  )
})

const loginStyles = css({ borderRadius: 'var(--radius-lg)', lineHeight: 'var(--text-sm--line-height)' })

/** A native link with the look of a button from button(). It stays a link and navigates without JavaScript. */
export function ButtonLogin() {
  return () => (
    <a href="#login" mix={[button({ variant: 'secondary', size: 'sm' }), loginStyles]}>
      Login
    </a>
  )
}

// Mirrors the arrow in right-to-left text, where onward points left.
const onwardStyles = css({ '& svg': mirrorInRtl })

/** Buttons in right-to-left text, with Arabic labels. The onward arrow mirrors. */
export function ButtonRtl(handle: Handle<{ language?: 'ar' | 'he' | 'en' }>) {
  let translations = {
    ar: {
      add: 'إضافة',
      button: 'زر',
      delete: 'حذف',
      submit: 'إرسال',
      loading: 'جاري التحميل',
    },
    he: {
      add: 'הוספה',
      button: 'כפתור',
      delete: 'מחק',
      submit: 'שלח',
      loading: 'טוען',
    },
    en: {
      add: 'Add',
      button: 'Button',
      delete: 'Delete',
      submit: 'Submit',
      loading: 'Loading',
    },
  }

  return () => {
    let { language = 'ar' } = handle.props
    let text = translations[language]

    return (
      <div dir={language === 'en' ? 'ltr' : 'rtl'} lang={language} mix={demoRowStyles}>
        <button mix={button({ variant: 'outline' })}>{text.button}</button>
        <button mix={button({ variant: 'destructive' })}>{text.delete}</button>
        <button mix={[button({ variant: 'outline' }), onwardStyles]}>
          {text.submit} <ArrowRightIcon data-icon="inline-end" />
        </button>
        <button aria-label={text.add} mix={button({ variant: 'outline', size: 'icon' })}>
          <PlusIcon />
        </button>
        <button disabled mix={button({ variant: 'secondary' })}>
          <Spinner decorative data-icon="inline-start" /> {text.loading}
        </button>
      </div>
    )
  }
}

/** Every variant at every text size. */
export function ButtonVariantsAndSizes() {
  return () => (
    <div mix={stackStyles}>
      {(['xs', 'sm', 'default', 'lg'] as const).map((size) => (
        <div key={size} mix={rowStyles}>
          {buttonVariantNames.map((variant) => (
            <button key={variant} mix={button({ variant, size })}>
              {variant === 'default' ? 'Send' : variant[0].toUpperCase() + variant.slice(1)}
            </button>
          ))}
        </div>
      ))}
    </div>
  )
}

/** Icons before or after the label. data-icon tightens the padding on that side. */
export function ButtonWithIcons() {
  return () => (
    <div mix={rowStyles}>
      <button mix={button({ variant: 'outline' })}>
        <PlusIcon data-icon="inline-start" />
        New invoice
      </button>
      <button mix={[button(), onwardStyles]}>
        Continue
        <ArrowRightIcon data-icon="inline-end" />
      </button>
      <button mix={button({ variant: 'destructive', size: 'sm' })}>
        <TrashIcon data-icon="inline-start" />
        Delete draft
      </button>
    </div>
  )
}

/** Icon sizes. An icon-only button names its action with aria-label. */
export function ButtonIconOnly() {
  let sizes = buttonSizes.filter((size) => size.startsWith('icon'))

  return () => (
    <div mix={rowStyles}>
      {sizes.map((size) => (
        <button key={size} aria-label="Add a line item" mix={button({ variant: 'outline', size })}>
          <PlusIcon />
        </button>
      ))}
      <button aria-label="Delete invoice INV-0042" mix={button({ variant: 'destructive', size: 'icon' })}>
        <TrashIcon />
      </button>
      <button aria-label="Continue to payment" mix={[button({ size: 'icon' }), onwardStyles]}>
        <ArrowRightIcon />
      </button>
    </div>
  )
}

/** Links that look like buttons keep their link role and navigate natively, also without JavaScript. */
export function ButtonAsLink() {
  return () => (
    <div mix={rowStyles}>
      <a href="#invoices" mix={button()}>
        View invoices
      </a>
      <a href="#reminders" mix={button({ variant: 'outline' })}>
        Reminders
      </a>
      <a href="#terms" mix={button({ variant: 'link' })}>
        Payment terms
      </a>
    </div>
  )
}

/** aria-invalid marks a button in red, for example one that confirms a form with errors. */
export function ButtonInvalid() {
  return () => (
    <div mix={rowStyles}>
      {buttonVariantNames.map((variant) => (
        <button key={variant} aria-invalid="true" mix={button({ variant })}>
          {variant[0].toUpperCase() + variant.slice(1)}
        </button>
      ))}
    </div>
  )
}

/** A disabled button says why in text next to it. */
export function ButtonDisabled(handle: Handle) {
  return () => {
    let reason = `${handle.id}-reason`

    return (
      <div mix={stackStyles}>
        <div mix={rowStyles}>
          <button disabled aria-describedby={reason} mix={button()}>
            Send
          </button>
          <button disabled aria-describedby={reason} mix={button({ variant: 'outline' })}>
            Schedule
          </button>
          <button disabled aria-describedby={reason} mix={button({ variant: 'destructive' })}>
            Delete
          </button>
        </div>
        <p id={reason} mix={hintStyles}>
          Paid invoices can't be sent, scheduled or deleted.
        </p>
      </div>
    )
  }
}

const fieldStyles = css({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr)',
  gap: space(1.5),
  maxWidth: '24rem',
  '& label': { fontSize: 'var(--text-sm)', lineHeight: 'var(--text-sm--line-height)', fontWeight: 500 },
})
const inputStyles = css({
  minHeight: space(9),
  paddingInline: space(2.5),
  border: '1px solid var(--input)',
  borderRadius: 'var(--radius-md)',
  backgroundColor: 'transparent',
})

export interface ButtonFormProps {
  /** Where Send and Schedule post the form. */
  action: string
  /** Where Save draft posts it instead, without validation. */
  draftAction: string
}

/**
 * Submit, reset and action buttons in one form. Send and Schedule submit their
 * name and value, Save draft overrides the action and skips validation, Preview
 * runs JavaScript without submitting, and Reset restores the defaults.
 */
export const ButtonForm = clientEntry(import.meta.url, function ButtonForm(handle: Handle<ButtonFormProps>) {
  let previews = 0

  return () => {
    let { action, draftAction } = handle.props
    let email = `${handle.id}-email`

    return (
      <form action={action} method="post" mix={stackStyles}>
        <div mix={fieldStyles}>
          <label for={email}>Billing email</label>
          <input id={email} name="email" type="email" required defaultValue="billing@acme.example" mix={inputStyles} />
        </div>
        <div mix={rowStyles}>
          <button type="submit" name="intent" value="send" mix={[button(), onwardStyles]}>
            Send reminder
            <ArrowRightIcon data-icon="inline-end" />
          </button>
          <button type="submit" name="intent" value="schedule" mix={button({ variant: 'outline' })}>
            Schedule
          </button>
          <button type="submit" formAction={draftAction} formNoValidate mix={button({ variant: 'secondary' })}>
            Save draft
          </button>
          <button
            mix={[
              button({ variant: 'ghost' }),
              on('click', () => {
                previews++
                void handle.update()
              }),
            ]}
          >
            Preview
          </button>
          <button type="reset" mix={button({ variant: 'ghost' })}>
            Reset
          </button>
        </div>
        <p role="status" mix={hintStyles}>
          {previews === 0 ? '' : `Preview opened ${previews === 1 ? 'once' : `${previews} times`}. Nothing was sent.`}
        </p>
      </form>
    )
  }
})

const spinStyles = css({
  display: 'inline-flex',
  animation: 'remixcn-button-spin 1s linear infinite',
  '@keyframes remixcn-button-spin': { to: { transform: 'rotate(360deg)' } },
  // Reduced motion keeps the ring still; the label still says it's saving.
  '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
})

function wait(ms: number, signal: AbortSignal) {
  return new Promise<void>((resolve) => {
    let timer = setTimeout(resolve, ms)
    signal.addEventListener(
      'abort',
      () => {
        clearTimeout(timer)
        resolve()
      },
      { once: true },
    )
  })
}

/**
 * A loading state that keeps focus: focusableWhenDisabled leaves the button
 * focusable while it saves and cancels further clicks. The changing label
 * names the button through aria-labelledby, and a status says when it's done.
 */
export const ButtonLoading = clientEntry(
  import.meta.url,
  function ButtonLoading(handle: Handle<{ duration?: number }>) {
    let saving = false
    let saved = false

    return () => {
      let label = `${handle.id}-label`

      return (
        <div mix={rowStyles}>
          <button
            disabled={saving}
            aria-labelledby={label}
            mix={[
              button({ variant: 'outline', focusableWhenDisabled: true }),
              on('click', async (_event, signal) => {
                saving = true
                saved = false
                await handle.update()
                await wait(handle.props.duration ?? 2000, signal)
                if (signal.aborted) return
                saving = false
                saved = true
                void handle.update()
              }),
            ]}
          >
            {saving ? (
              <span mix={spinStyles} data-icon="inline-start">
                <LoaderIcon />
              </span>
            ) : (
              <SaveIcon data-icon="inline-start" />
            )}
            <span id={label}>{saving ? 'Saving template…' : 'Save template'}</span>
          </button>
          <p role="status" mix={hintStyles}>
            {saved ? 'Template saved.' : ''}
          </p>
        </div>
      )
    }
  },
)

const pillStyles = css({ borderRadius: '999px', paddingInline: space(4) })
const brandStyles = css({
  display: 'contents',
  '--primary': 'light-dark(oklch(0.488 0.217 264.4), oklch(0.809 0.105 251.8))',
  '--primary-foreground': 'light-dark(oklch(0.985 0 0), oklch(0.205 0 0))',
})

/**
 * Overrides without editing the component: a css() passed with mix renders
 * after the button's own rule, so it wins, and a token set on an ancestor
 * reaches every button inside. data-variant and data-size let an app rule in
 * @layer app target one variant.
 */
export function ButtonOverrides() {
  return () => (
    <div mix={rowStyles}>
      <button mix={[button(), pillStyles]} data-override="mix">
        Pill
      </button>
      <span mix={brandStyles} data-override="token">
        <button mix={button()}>Brand color</button>
        <a href="#brand" mix={button({ variant: 'link' })}>
          Brand link
        </a>
      </span>
    </div>
  )
}
