// The page's outline, which marks its entry for the part of the page the
// reader is in, as they scroll, with aria-current="location". The server
// renders its links without a mark, so they work without scripting. The entry
// is the last one whose heading reached the top of the window, where a link
// to it scrolls it, and at the end of the page, the last heading in view.
// Once an in-place navigation has rendered, hydrated and restored its scroll,
// it measures again: a page's examples change height as they hydrate, and
// Firefox can restore Back's position before that, so no scroll follows.
import { clientEntry } from 'remix/component'
import type { Handle } from 'remix/component'

export interface OutlineSection {
  id: string
  title: string
  /** Headings inside the section, listed under it, such as a page's examples. */
  subsections?: OutlineSection[]
}

/** Some room below the heading's scroll margin, so a heading a link scrolled to counts as reached. */
const slack = 8

/** Every section's id in the order the outline lists them, each section before the headings inside it. */
export function outlineIds(sections: OutlineSection[]): string[] {
  return sections.flatMap((section) => [section.id, ...outlineIds(section.subsections ?? [])])
}

/** The id of the heading in view: the last one that reached the top, or at the end, the last in view. */
export function currentSection(ids: string[]): string | undefined {
  let atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
  // A link scrolls its heading below the page's scroll padding, which keeps it
  // clear of the sticky header, and the heading's own scroll margin.
  let padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0
  let current: string | undefined
  for (let id of ids) {
    let target = document.getElementById(id)
    if (!target) continue
    let top = target.getBoundingClientRect().top
    let reached = top <= padding + (parseFloat(getComputedStyle(target).scrollMarginTop) || 0) + slack
    if (reached || (atEnd && top < window.innerHeight)) current = id
  }
  return current
}

function OutlineList(handle: Handle<{ sections: OutlineSection[]; active: string | undefined }>) {
  return () => (
    <ul>
      {handle.props.sections.map((section) => (
        <li key={section.id}>
          <a href={`#${section.id}`} aria-current={section.id === handle.props.active ? 'location' : undefined}>
            {section.title}
          </a>
          {section.subsections && section.subsections.length > 0 ? (
            <OutlineList sections={section.subsections} active={handle.props.active} />
          ) : null}
        </li>
      ))}
    </ul>
  )
}

export const Outline = clientEntry(import.meta.url, function Outline(handle: Handle<{ sections: OutlineSection[] }>) {
  let active: string | undefined
  let frame = 0
  let measured: OutlineSection[] | undefined

  let mark = () => {
    frame = 0
    let next = currentSection(outlineIds(handle.props.sections))
    if (next === active) return
    active = next
    void handle.update()
  }
  let schedule = () => {
    if (frame === 0) frame = requestAnimationFrame(mark)
  }

  handle.queueTask(() => {
    if (handle.signal.aborted) return
    window.addEventListener('scroll', schedule, { passive: true, signal: handle.signal })
    window.addEventListener('resize', schedule, { signal: handle.signal })
    window.addEventListener('hashchange', schedule, { signal: handle.signal })
    window.navigation?.addEventListener('navigatesuccess', schedule, { signal: handle.signal })
    handle.signal.addEventListener('abort', () => cancelAnimationFrame(frame), { once: true })
  })

  return () => {
    let { sections } = handle.props
    // The first render, and each in-place navigation, which brings the new
    // page's sections, measure the headings on the page anew.
    if (sections !== measured) {
      measured = sections
      handle.queueTask((signal) => {
        if (!signal.aborted) mark()
      })
    }

    return (
      <nav aria-labelledby="docs-toc-title" data-docs-toc="">
        <p id="docs-toc-title">On this page</p>
        <OutlineList sections={sections} active={active} />
      </nav>
    )
  }
})
