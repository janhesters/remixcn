// The header's theme button flips between light and dark, as shadcn's site
// does. A reader who never picked one follows the device, so the button
// flips from the scheme the device shows. A saved System choice from the
// earlier radios still follows the device until the reader presses it.
import type { ThemeChoice } from '../../../../registry/lib/theme-keeper.ts'

export type Scheme = 'light' | 'dark'

/** The scheme a choice shows: its own, or the device's for System. */
export function resolveScheme(choice: ThemeChoice, deviceDark: boolean): Scheme {
  if (choice === 'system') return deviceDark ? 'dark' : 'light'
  return choice
}

/** The scheme the button switches to: the other one than the page shows. */
export function nextScheme(choice: ThemeChoice, deviceDark: boolean): Scheme {
  return resolveScheme(choice, deviceDark) === 'dark' ? 'light' : 'dark'
}
