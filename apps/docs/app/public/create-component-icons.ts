// The icons RemixCN's components draw from icons.tsx, such as Select's
// chevron, in Create's preview frame: the frame draws each one in every icon
// library a preset may name, beside its Lucide drawing, as presetIcon() draws
// a card's icons, and create-assets.css shows only the drawing of the library
// the frame's preset names. So the frame shows the drawing an app the preset
// installs gets from its icons-<library> item (#266). An icon is known by its
// Lucide drawing, which icons.tsx renders for each export that
// presetComponentIcons maps to a role. Drawing starts once the frame's client
// entries hydrated, and follows the icons they render later, such as an open
// menu's, without touching the elements the components own.
import { iconLibraryOptions } from '../../../../packages/cli/src/preset.ts'
import { presetComponentIcons, presetIconDrawing } from '../../../../packages/cli/src/preset-icons.ts'
import type { PresetIconNode, PresetIconRole } from '../../../../packages/cli/src/preset-icons.ts'

const svgNamespace = 'http://www.w3.org/2000/svg'
/** Set on an icon the frame drew, to the role it drew, which create-assets.css reads. */
export const componentIconAttribute = 'data-preset-component-icon'

const drawingKey = (nodes: ReadonlyArray<PresetIconNode>) =>
  JSON.stringify(nodes.map(([tag, attributes]) => [tag, Object.entries(attributes).sort()]))

const roleByDrawing = new Map<string, PresetIconRole>(
  Object.values(presetComponentIcons).map((role) => [drawingKey(presetIconDrawing(role, 'lucide').nodes), role]),
)

/** The role of a component's icon, read from its own drawing, or undefined for any other SVG. */
export function componentIconRole(svg: Element): PresetIconRole | undefined {
  let nodes: PresetIconNode[] = [...svg.children].map((child) => [
    child.localName,
    Object.fromEntries(
      [...child.attributes].filter((attribute) => attribute.name !== 'class').map((a) => [a.name, a.value]),
    ),
  ])
  return nodes.length === 0 ? undefined : roleByDrawing.get(drawingKey(nodes))
}

const drawnByFrame = (node: Node) => node instanceof Element && node.hasAttribute('data-preset-icon')

/** Spinner draws its own ring, which an installed icon library doesn't replace, so the frame leaves it too. */
const drawsItself = (svg: Element) => svg.getAttribute('data-slot') === 'spinner'

/** Draws a component's icon in every library, once, unless it isn't one. */
function drawIcon(svg: Element) {
  if (svg.hasAttribute(componentIconAttribute) || drawsItself(svg)) return
  let role = componentIconRole(svg)
  if (!role) return
  svg.setAttribute(componentIconAttribute, role)
  for (let { value: library } of iconLibraryOptions) {
    let drawing = presetIconDrawing(role, library)
    let group = document.createElementNS(svgNamespace, 'g')
    group.setAttribute('data-preset-icon', library)
    group.setAttribute('data-preset-icon-glyph', drawing.glyph)
    for (let [name, value] of Object.entries(drawing.group)) group.setAttribute(name, value)
    for (let [tag, attributes] of drawing.nodes) {
      let element = document.createElementNS(svgNamespace, tag)
      for (let [name, value] of Object.entries(attributes)) element.setAttribute(name, value)
      group.append(element)
    }
    svg.append(group)
  }
}

/** Takes back the frame's drawings of an icon whose component changed its drawing, then draws it again. */
function redrawIcon(svg: Element) {
  for (let child of Array.from(svg.children)) if (drawnByFrame(child)) child.remove()
  svg.removeAttribute(componentIconAttribute)
  drawIcon(svg)
}

/** Draws every component icon under `root`. */
export function drawComponentIcons(root: ParentNode) {
  if (root instanceof Element && root.localName === 'svg') drawIcon(root)
  for (let svg of root.querySelectorAll('svg')) drawIcon(svg)
}

/**
 * Draws the component icons under `root` once Remix's runtime hydrated the
 * frame, which `data-ready` on the root element marks, then each icon the page
 * adds or a component redraws, until `signal` aborts.
 */
export function followComponentIcons(root: Element, signal: AbortSignal) {
  let follow = () => {
    drawComponentIcons(root)
    let observer = new MutationObserver((records) => {
      for (let record of records) {
        let target = record.target
        let own = [...record.addedNodes, ...record.removedNodes].every(drawnByFrame)
        if (target instanceof Element && target.hasAttribute(componentIconAttribute) && !own) redrawIcon(target)
        for (let node of record.addedNodes) if (node instanceof Element && !drawnByFrame(node)) drawComponentIcons(node)
      }
    })
    observer.observe(root, { childList: true, subtree: true })
    signal.addEventListener('abort', () => observer.disconnect(), { once: true })
  }

  let document = root.ownerDocument
  if (document.documentElement.hasAttribute('data-ready')) return follow()
  let ready = new MutationObserver(() => {
    if (!document.documentElement.hasAttribute('data-ready')) return
    ready.disconnect()
    if (!signal.aborted) follow()
  })
  ready.observe(document.documentElement, { attributes: true, attributeFilter: ['data-ready'] })
  signal.addEventListener('abort', () => ready.disconnect(), { once: true })
}
