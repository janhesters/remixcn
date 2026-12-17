import { clientEntry, on } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'

export function ThemeContext(handle: Handle<{ value: string; children?: RemixNode }, string>) {
  handle.context.set(handle.props.value)
  return () => <section data-testid="provider">{handle.props.children}</section>
}

export const OuterEntry = clientEntry(
  '/assets/fixture/entries.tsx#OuterEntry',
  function OuterEntry(handle: Handle<{ children?: RemixNode }>) {
    let outerClicks = 0
    return () => (
      <div data-testid="outer-box">
        <button
          data-testid="outer-btn"
          mix={on('click', () => {
            outerClicks += 1
            void handle.update()
          })}
        >
          Outer: {outerClicks}
        </button>
        {handle.props.children}
      </div>
    )
  },
)

export const InnerEntry = clientEntry(
  '/assets/fixture/entries.tsx#InnerEntry',
  function InnerEntry(handle: Handle<{ label: string }>) {
    let count = 0
    return () => {
      let theme = handle.context.get(ThemeContext)
      return (
        <button
          data-testid="inner-btn"
          data-theme-ctx={theme ?? 'client'}
          mix={on('click', () => {
            count += 1
            void handle.update()
          })}
        >
          {handle.props.label}: {count}
        </button>
      )
    }
  },
)
