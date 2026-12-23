# Slider

One or more thumbs on a shared track. You render the elements: a root, a track with its filled range, and one native `<input type="range">` per thumb, which `slider.Context` and the role mixins wire together. Each thumb is the native input, so it has the slider role, keyboard focus and its own form value, and it works before hydration and without JavaScript. Once your client entry hydrates, the mixins take over the pointer and the keys, so thumbs keep their order and the range between them follows.

- Source: `registry/ui/slider.tsx`. Needs `registry/lib/theme.css`, `registry/lib/styles.ts`, `registry/lib/state.ts` and `registry/lib/gesture.ts`, whose `drag()` mixin follows the pointer.
- Examples: `registry/examples/slider-example.tsx`. Run them with `bun run slider-examples` (http://localhost:4410/).
- Upstream: shadcn/ui [`slider.tsx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/ui/slider.tsx), its [docs](https://ui.shadcn.com/docs/components/base/slider), and [Base UI Slider](https://base-ui.com/react/components/slider.md).

## Usage

Render `slider.Context` with the values, and your own elements inside it, each with its role's mixin. Mixins run inside a client entry, so render the slider in yours:

```tsx
import { clientEntry, type Handle } from 'remix/component'
import { onSliderChange, slider } from '#remixcn/ui/slider.tsx'

export const PriceRange = clientEntry(import.meta.url, function PriceRange(handle: Handle) {
  let values = [200, 800]

  return () => (
    <slider.Context defaultValue={[200, 800]} max={1000} step={10}>
      <div
        aria-label="Price range"
        mix={[
          slider.root(),
          onSliderChange((event) => {
            values = [...event.values]
            handle.update()
          }),
        ]}
      >
        <div mix={slider.track()}>
          <div mix={slider.range()} />
        </div>
        <input type="range" name="price" aria-label="Minimum price" mix={slider.thumb(0)} />
        <input type="range" name="price" aria-label="Maximum price" mix={slider.thumb(1)} />
      </div>
      <p>
        ${values[0]} to ${values[1]}
      </p>
    </slider.Context>
  )
})
```

One thumb needs only `slider.thumb()`, whose index is 0 by default. A controlled slider passes `value` and follows `SliderChangeEvent`.

## API

### `slider.Context`

Holds the values the root, track, range and thumbs share. It renders nothing of its own.

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `value` | `number \| number[]` | | The controlled value: one number for one thumb, or one number per thumb. The slider shows only this value and asks for changes with `SliderChangeEvent` |
| `defaultValue` | `number \| number[]` | one thumb at `min` | The starting value when the slider owns it, and the value a form reset returns to |
| `min`, `max` | `number` | `0`, `100` | The range. `min` must be less than `max` |
| `step` | `number` | `1` | Values are `min` plus whole steps. A `max` that isn't a step stops at the last step below it, as a native range input does |
| `largeStep` | `number` | a tenth of the range, at least one step | How far Page Up, Page Down and Shift with an arrow key move a thumb |
| `minStepsBetweenValues` | `number` | `0` | The whole steps two neighbouring thumbs keep between them |
| `thumbCollisionBehavior` | `'push' \| 'none'` | `'push'` | What a thumb the pointer presses or drags does at its neighbour: `'push'` moves the neighbours along, `'none'` stops it there. Keys always stop at a neighbour. See [Values, order and reset](#values-order-and-reset) |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | A vertical slider fills the height of its container, at least 10rem |
| `disabled` | `boolean` | `false` | Disables every thumb natively, so the form leaves the slider out. A disabled `<fieldset>` around the slider does the same |
| `format` | `Intl.NumberFormatOptions` | | Turns each value into `aria-valuetext`, such as `{ style: 'currency', currency: 'USD' }` |
| `locale` | `string` | the runtime's | The locale of `format`. Set it, so the server and the browser render the same text |

### The role mixins

| Mixin | On | What it does |
| --- | --- | --- |
| `slider.root()` | the element around the track and the thumbs, such as a `<div>` | Lays them out, takes every press and drag of the pointer through `drag()`, moves the nearest thumb, and announces the change and commit events. It writes `data-slot="slider"`, `data-orientation`, `data-disabled`, `data-dragging`, and `--slider-start` and `--slider-end` after your own `style`. Several thumbs that the root names with `aria-label` or `aria-labelledby` make it a `group`, unless it has a role of its own |
| `slider.track()` | the track, inside the root | Draws the track the thumbs move along |
| `slider.range()` | the filled range, inside the track | Fills the track from its start to one thumb, or between the first and the last of several |
| `slider.thumb(index)` | a native `<input type="range">`, inside the root | Makes the input the thumb at `index`, 0 by default: its `type`, `min`, `max`, `step` and starting value, `aria-valuemin` and `aria-valuemax` where its neighbours narrow its bounds, `aria-orientation` for a vertical slider, and `aria-valuetext` from `format`. Your `name`, `form`, `id`, labels and other attributes stay yours |

Each mixin composes with yours on the same element, such as `css()`, `on()`, `ref()` or `onSliderChange()`.

The slider throws a `SliderError` for a range or value it can't use, with a message that names the prop: a value or bound that isn't a finite number, `min` not below `max`, a `step` or `largeStep` of 0 or less, a `minStepsBetweenValues` that isn't a whole number of 0 or more, an empty array, or more thumbs than the range fits with their minimum steps. A role outside `slider.Context` and a `slider.thumb(index)` without a value throw one too.

### Events

The slider tells its ancestors about changes in two ways:

- **Native events** on the thumb that moved, as a native range input does: `input` for every change, and `change` when the user settles on a value. Forms and listeners that already read range inputs keep working.
- **`SliderChangeEvent`** (`remixcn:slider-change`) and **`SliderCommitEvent`** (`remixcn:slider-commit`) bubble from the root with every value at once. A change is proposed before the thumbs move: a listener that calls `preventDefault()` keeps the values as they were, and nothing commits:

| Property | What it holds |
| --- | --- |
| `values` | One value per thumb, from the lowest to the highest |
| `index` | The thumb that moved, or `-1` for a reset |
| `reason` | Change: `'keyboard'`, `'track-press'`, `'drag'`, `'cancel'`, `'input'` or `'reset'`. Commit: `'keyboard'`, `'track-press'`, `'drag'` or `'input'` |

Listen with `onSliderChange(handler)` and `onSliderCommit(handler)` on the root or any ancestor in your client entry. A change fires while a thumb moves; a commit fires after each key, and when a press or drag ends. Neither fires when nothing moved. A canceled drag fires a change back to where it started, within the slider's current range, and commits nothing.

### Value helpers

`getSliderRange(options)`, `snapSliderValue(value, range)`, `normalizeSliderValues(value, range)`, `getThumbBounds(values, index, range)` and `moveSliderThumb(values, index, value, range)` hold the rules the component uses. They have no DOM, so a server action can read a submitted form with the same rules:

```ts
let range = getSliderRange({ max: 1000, step: 10, minStepsBetweenValues: 5 })
let [minimum, maximum] = normalizeSliderValues(formData.getAll('price').map(Number), range)
```

## Values, order and reset

- **Order.** Values are always sorted from the lowest to the highest. The first thumb holds the lowest value, so its name, such as "Minimum price", stays right. An unsorted `value` or `defaultValue` is sorted.
- **Snapping.** Every value snaps to the nearest step from `min`, and a value halfway between two steps takes the larger one, as a native range input does. Fractional steps stay exact: 0.1 + 0.2 is 0.3.
- **Clamping.** Values outside `min` and `max` move to the nearest end. Neighbouring thumbs move apart to keep `minStepsBetweenValues`.
- **No crossing.** Thumbs never pass each other, so each thumb keeps its index, its name and its form value. A thumb whose neighbours narrow its bounds tells assistive technology with `aria-valuemin` and `aria-valuemax`, which follow as the neighbours move. Its native `min` and `max` stay those of the whole track, which place the thumb on it.
- **Pushing (pointer).** With `thumbCollisionBehavior="push"`, the default as in Base UI, a thumb the pointer presses or drags into a neighbour moves that neighbour along, and the next one after it, each kept `minStepsBetweenValues` apart, until the last one reaches the end of the track. So a range at `[25, 50]` whose lower thumb is dragged to 80 reads `[80, 80]`. A pushed thumb stays where it was pushed when the drag turns back: dragging on to 30 gives `[30, 80]`. Each thumb that moved fires its own native `input` while the drag runs and `change` when it ends; the slider's change and commit events name the dragged thumb and carry every value. A canceled drag, such as a touch the page scrolls, returns every thumb to where the drag started and commits nothing. With `thumbCollisionBehavior="none"`, a dragged thumb stops at its neighbour. Base UI's `swap` isn't ported, because it changes which thumb holds which value.
- **Keys and assistive technology** never push. A focused thumb moves between its neighbours, minus the minimum steps, and Home and End move it to those bounds, so after a push both thumbs can still be reached and moved apart from the keyboard. A value assistive technology sets stays inside the same bounds.
- **Two thumbs on one value.** A press on them waits for the pointer to move: moving up takes the upper thumb, moving down the lower one, so thumbs at `max` never get stuck.
- **Changed props.** The slider reads its props on every render. A new controlled `value` shows at once. A new `min`, `max` or `step` clamps and snaps the current values, also of an uncontrolled slider, without firing events. A controlled slider gets or loses thumbs with its value's length; the existing thumbs keep their inputs.
- **Form values.** Each thumb submits its own value under its `name`. Give the thumbs of a range one name, so `formData.getAll(name)` lists them from the lowest to the highest, also the values a push set. A disabled slider, also one in a disabled `<fieldset>`, submits nothing and takes no input.
- **Reset.** A form reset returns every thumb to `defaultValue`, also the thumbs a push moved, or, for a controlled slider without one, to the value it first rendered. The slider then fires a change with reason `'reset'`, so a controlled owner can follow. An owner that ignores it keeps its value. A listener that cancels the reset with `preventDefault()` leaves the slider as it is. Without JavaScript the native reset does the same.
- **Assistive technology** may set a thumb's value and fire native `input` and `change` itself, for example a screen reader's swipe gesture. The slider keeps that value inside the thumb's bounds and reports it with reason `'input'`.

## Keyboard and pointer

| Key | Moves the focused thumb |
| --- | --- |
| Arrow Right, Arrow Up | One step up. In right-to-left text, Arrow Right moves down |
| Arrow Left, Arrow Down | One step down. In right-to-left text, Arrow Left moves up |
| Shift with an arrow, Page Up, Page Down | One large step |
| Home, End | To the lowest or highest value the thumb may take |

Keys with Alt, Control or Meta stay with the browser. The slider keeps a handled key from scrolling the page, also at an end.

- **Press.** A press on a thumb, up to 13px from its middle, takes it where it is and focuses it, and nothing changes until the pointer moves. A press elsewhere on the track or its band moves the nearest thumb there. The value commits when the press ends.
- **Drag.** A thumb keeps its distance from the pointer that took it. The slider captures the pointer, so a drag keeps going outside the track and outside the window. Only the pointer that started the drag moves the thumb.
- **Cancel.** When the browser cancels the pointer, such as when a touch turns into scrolling, every thumb returns to where the drag started, also the neighbours it pushed, and nothing commits. The slider fires one change with reason `'cancel'`, which names the dragged thumb and carries every value, and each thumb that moves back fires its native `input`. When the app changed `min`, `max` or `step` during the drag, the starting values are first snapped and clamped to the new range, as a changed range does to the current values, so listeners never get a value outside it.
- **Touch.** A finger that starts on a thumb or the track drags the slider at any angle, and the page stays still. On the band beside them, a horizontal slider lets the page scroll vertically, and a vertical one horizontally, which cancels the press.
- **Removal.** Removing the slider during a drag removes its listeners, so a late pointer event changes and commits nothing. A slider that becomes disabled during a drag, by its prop or its `<fieldset>`, cancels it. When a controlled owner removes the dragged thumb, the drag ends where the owner's value is, without restoring old values.

## Without JavaScript and before hydration

The server renders your native range inputs with their values, range, names and labels. Before hydration and without JavaScript:

- Keyboard, a drag on a thumb, forms and reset work natively.
- The filled range stays where the server drew it.
- Thumbs of a range can pass each other. The form still sends one value per thumb, so a server should sort or validate them, for example with `normalizeSliderValues`.
- A press on the track doesn't move a thumb.

When your client entry hydrates, the slider takes over the values the user set before.

## Composition and styling

- **Labels.** Each thumb is your input, so name it as you name any input: `aria-label`, `aria-labelledby`, or its `id` with `<label for>`. Give several thumbs names that tell them apart, such as "Minimum price" and "Maximum price", and name the group with `aria-label` or `aria-labelledby` on the root, or put the slider in a `<fieldset>` with a `<legend>`.
- **Value text.** Show the values next to the slider by listening for `SliderChangeEvent`, as the Controlled and Form examples do. Use `format` so screen readers hear the same text.
- **Size.** A horizontal slider is as wide as its container. A vertical one is as tall as its container, at least 10rem. Set `--slider-thumb-size` on the root or an ancestor for larger thumbs; the default is 0.75rem. The root takes presses on a band at least 24px across, WCAG 2.2's minimum target size, so a slider takes 24px of height (or width, when vertical) around its 12px thumbs. A thumb's own press area reaches 7px past its edge on every side, also past the slider's end where a thumb sits, without taking room in the layout.
- **Colors.** The track uses `--muted`, the filled range `--primary`, and the thumb's border, its hover halo and its focus ring `--ring`, on a white thumb. A `--primary` on an ancestor reaches the filled range, and a `--ring` the thumb.
- **Parts.** The root, track, range and thumbs carry `data-slot` (`slider`, `slider-track`, `slider-range`, `slider-thumb`), and `data-orientation` and `data-disabled`; the root and the dragged thumb also `data-dragging`. A thumb also has `data-index`, and `data-hover` while the mouse is where a press would take it. The root's `--slider-start` and `--slider-end` hold where the range starts and ends, from 0 to 1. Your own `css()` on a part composes with its mixin; target them from a rule in `@layer app` for a reliable override.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `Slider` on Base UI's `Slider.Root` | `slider.Context` with its values, and `slider.root()` on your element | The state goes to the Context, the element and its behavior to the mixin (R-1667). No client entry: mixins can't cross into one, so the slider runs inside yours |
| `Slider.Control` | `slider.root()` | The root takes the pointer through `drag()` from `registry/lib/gesture.ts`, so the separate control `<div>` goes |
| `Slider.Track` | `slider.track()`, `data-slot="slider-track"` | |
| `Slider.Indicator` | `slider.range()`, `data-slot="slider-range"` | From the start of the track to a single thumb, or between the outer thumbs |
| `Slider.Thumb` with its nested `<input type="range">` | `slider.thumb(index)` on your native `<input type="range">`, `data-slot="slider-thumb"` | Base UI hides the input inside a `<div>` thumb. RemixCN draws the input's own thumb, so it works without JavaScript |
| shadcn's thumb count from `value`, `defaultValue` or `[min, max]` | From `value` or `defaultValue`, else one thumb at `min` | shadcn draws two thumbs for `defaultValue={50}`. Base UI's state has one value there |
| `value`, `defaultValue`, `min`, `max`, `step`, `largeStep`, `minStepsBetweenValues`, `orientation`, `disabled`, `format`, `locale` | Same props on `slider.Context`; `name` and `form` on each thumb's input | `largeStep` defaults to a tenth of the range, at least one step, instead of 10, which is the same for 0 to 100 |
| `onValueChange`, `onValueCommitted` | `SliderChangeEvent`, `SliderCommitEvent`, `onSliderChange()`, `onSliderCommit()`, and native `input` and `change` | Remix passes events, not callbacks. A change is cancelable, as Base UI's `eventDetails.cancel()`. Reasons as Base UI's, plus `cancel` and `reset` |
| `thumbAlignment="edge"` | Always edge-aligned | A native thumb stays inside its input. `center` isn't ported |
| `thumbCollisionBehavior` | `'push'` (default) or `'none'`, for the pointer only | Same as Base UI's. `swap` isn't ported; see Values |
| Thumb `getAriaLabel`, `aria-label` per thumb | `aria-label` or `aria-labelledby` on each thumb's input | |
| Thumb `getAriaValueText`, `aria-valuetext` | `format` and `locale` | |
| Thumb `index`, `inputRef`, `tabIndex` | `slider.thumb(index)` on your input, with your own `ref()` and attributes | Per-thumb `disabled` isn't ported: the Context disables every thumb |
| `Slider.Value`, `Slider.Label` | Not ported | shadcn's `Slider` doesn't render them. Use your own text, `aria-labelledby` or a `<fieldset>` |
| `render`, `className` and `style` functions | Your own elements | You render each part, with its `class`, `style`, `data-*` and `mix` |
| `Field.Root` states (`data-valid`, `data-touched`, …) | Not ported | RemixCN's Field has no such states |
| `cn-slider`: `data-vertical:min-h-40` | `min-height: calc(var(--spacing) * 40)` on a vertical root | |
| Nova's `cn-slider-track`: `bg-muted rounded-full h-1` / `w-1` | Same | Draws its edge in forced colors |
| `cn-slider-range`: `bg-primary` | Same | `Highlight` in forced colors |
| Nova's `cn-slider-thumb`: `size-3 rounded-full border border-ring bg-white`, with `after:-inset-2` for a 26px pointer target | Same, on `::-webkit-slider-thumb` and `::-moz-range-thumb`, with the same 26px target | The root takes the pointer for its thumbs, and its `::before` reaches past its box where a thumb's target does. The root around the track is at least 24px across, WCAG 2.2's minimum |
| `hover:ring-3 active:ring-3 focus-visible:ring-3 ring-ring/50` | A 3px halo while the pointer is in the thumb's press area and while dragging, and the theme's 2px outline in `--ring` on keyboard focus, since the halo at 50% is too faint to show focus | The outline stays visible in forced colors, and reaches 3:1 with more contrast |
| `data-disabled:opacity-50`, `disabled:pointer-events-none` | Same, on the root, also when a disabled `<fieldset>` disables its thumbs | The thumbs dim once, not twice |
| `touch-none` on the control | The root cancels a `touchstart` on a thumb or the track, and has `touch-action: pan-y` (horizontal) or `pan-x` (vertical) beside them | The control is only as large as the track and its thumbs. RemixCN's root has a 24px band around them, where the page still scrolls and a scroll cancels the drag |
| Docs: Basic, Range, Multiple Thumbs, Vertical, Controlled, Disabled, RTL | `SliderBasic`, `SliderRange`, `SliderMultiple`, `SliderVertical`, `SliderControlled`, `SliderDisabled`, `SliderRtl` | The docs' values, each centered at most 20rem wide (`mx-auto w-full max-w-xs`). Each example is a client entry, and each thumb is named with `aria-label` |
| `field-slider` (Price Range) | `SliderPriceForm` | A form with per-thumb values, reset and currency value text. Uses a `<fieldset>` until Field is ported |

## Accessibility checks

Automated (`bun run check`). The component and end-to-end tests run in Chromium, Firefox and WebKit. Real touches and the accessibility tree are checked in Chromium only, the one engine that lets a test drive them:

- Each thumb is a native range input with its name, value, range, `aria-orientation` for vertical sliders, and `aria-valuetext` from `format`. Several thumbs have their own names and a named group.
- Chromium's accessibility tree gives each thumb of a range the bounds its neighbours leave it, and updates them when a neighbour moves.
- Arrows, Shift, Page Up, Page Down, Home and End move a thumb, with the arrows swapped in right-to-left text. Keys at an end don't scroll the page.
- A press, a mouse drag past the end of the track, a tap, and a canceled touch behave as described above. A thumb is taken up to 13px off its middle without moving, a slanted touch from it drags, and a steep one from beside the track scrolls the page.
- Thumbs never cross, by key, pointer or assistive technology, and keep their inputs and names. A pointer drag pushes its neighbours by default, also several in turn and in both directions, keeps them on the way back, and a canceled one returns every thumb, also within a range the app narrowed during the drag. With `'none'` it stops at its neighbour. Keys still stop at a neighbour after a push.
- Forms get one value per thumb in order, reset works and a canceled reset changes nothing, a disabled slider or fieldset submits nothing and ignores keys and the pointer, and the form works without JavaScript.
- The filled range and the thumb border are 3:1 or more against their surface in both themes.
- The focus ring shows on the focused thumb, also in forced colors. The track and range stay visible in forced colors.
- The thumb's halo takes no time with reduced motion.
- axe-core's WCAG 2.2 A and AA rules pass on the example page. Its target-size rule sizes each thumb by its input, which spans the whole track, and sees the inputs of a range as overlapping. They take no pointer, so the test leaves only them out of that rule, and checks the real targets instead: the band each thumb takes is at least 24 by 24 pixels on the example page, and a press beside a thumb on the band moves it.
- The page fits 320px without scrolling sideways, with normal text and at 200%.
- Removing the slider during a drag leaves no listener behind.

Not checked, so not claimed:

- Screen readers (NVDA, JAWS, VoiceOver, TalkBack) weren't tested, nor their swipe gestures on a real device.
- Only Chromium's accessibility tree was read for the thumbs' bounds. Firefox's and WebKit's weren't.
- Safari itself wasn't run, only Playwright's WebKit. Forced colors were emulated in Chromium and Firefox, not tested in Windows. WebKit has no forced colors mode. Touch was emulated in Chromium, not tested on a phone.
- Vertical sliders need `writing-mode` on range inputs (Chrome 124, Firefox 120 and Safari 17.4 or later). An older browser draws a vertical slider's thumb across its input.
- The empty track keeps shadcn's `--muted`, about 1.1:1 against the page in light mode. The thumb and the filled range carry the value at 3:1 or more.
- Thumbs of a range less than about 24px apart share the band between them, so each one's target is then narrower than 24px. The examples keep them farther apart. Keys move each thumb one step at a time.
- This isn't an accessibility certification.
