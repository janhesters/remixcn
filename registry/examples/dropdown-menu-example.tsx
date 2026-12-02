// RemixCN Dropdown Menu examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// Icon paths from Lucide 0.474.0 (ISC, Copyright (c) Lucide Contributors 2022).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md

// A theme picker, after shadcn's Radio Group example in
// dropdown-menu-example.tsx. It's a client entry, so its menu runs in the
// browser. Until then, and without JavaScript, the trigger opens the menu
// natively in the middle of the screen, where the choices do nothing.
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { Icon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { buttonVariants } from '#remixcn/ui/button.tsx'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
  dropdownMenuValueChangeType,
} from '#remixcn/ui/dropdown-menu.tsx'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const styles = {
  stack: css({ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', justifyItems: 'start', gap: space(2) }),
  status: css({
    margin: 0,
    color: 'var(--muted-foreground)',
    fontSize: 'var(--text-sm)',
    lineHeight: 'var(--text-sm--line-height)',
  }),
}

function SunIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon label={handle.props.label}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2" />
      <path d="M12 20v2" />
      <path d="m4.93 4.93 1.41 1.41" />
      <path d="m17.66 17.66 1.41 1.41" />
      <path d="M2 12h2" />
      <path d="M20 12h2" />
      <path d="m6.34 17.66-1.41 1.41" />
      <path d="m19.07 4.93-1.41 1.41" />
    </Icon>
  )
}

function MoonIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon label={handle.props.label}>
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
    </Icon>
  )
}

function ScreenIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon label={handle.props.label}>
      <rect width="20" height="14" x="2" y="3" rx="2" />
      <line x1="8" x2="16" y1="21" y2="21" />
      <line x1="12" x2="12" y1="17" y2="21" />
    </Icon>
  )
}

const themes = [
  { value: 'light', label: 'Light', icon: SunIcon },
  { value: 'dark', label: 'Dark', icon: MoonIcon },
  { value: 'system', label: 'System', icon: ScreenIcon },
] as const

/**
 * A theme picker on an icon button: Light, Dark or System, with a check mark
 * on the current one. Choosing one closes the menu and returns focus to the
 * button. An app would save the choice and set the theme; this one only
 * shows it.
 */
export const DropdownMenuThemePicker = clientEntry(import.meta.url, function DropdownMenuThemePicker(handle: Handle) {
  let theme = 'system'

  return () => {
    let current = themes.find((option) => option.value === theme) ?? themes[2]
    let CurrentIcon = current.icon

    return (
      <div mix={styles.stack}>
        <DropdownMenu>
          <DropdownMenuTrigger
            aria-label={`Theme: ${current.label}`}
            mix={buttonVariants({ variant: 'outline', size: 'icon' })}
          >
            <CurrentIcon />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuRadioGroup
              aria-label="Theme"
              value={theme}
              mix={on(dropdownMenuValueChangeType, (event) => {
                theme = event.value
                void handle.update()
              })}
            >
              {themes.map(({ value, label, icon: ThemeIcon }) => (
                <DropdownMenuRadioItem key={value} value={value}>
                  <ThemeIcon />
                  {label}
                </DropdownMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        </DropdownMenu>
        <p mix={styles.status}>Theme: {current.label}</p>
      </div>
    )
  }
})
