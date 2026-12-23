# Checkbox, Radio Group, Switch, Toggle and Toggle Group

These five catalog entries port shadcn/ui's Base UI components at the pinned commit to Remix 3 with native HTML. This page is their API reference, their composition notes, and their source and behavior map: what each upstream prop and behavior became, and what RemixCN leaves out and why.

Their sources are `registry/ui/checkbox.tsx`, `radio-group.tsx`, `switch.tsx`, `toggle.tsx` and `toggle-group.tsx`. Toggle and Toggle Group pass on the mixins of `registry/lib/toggle-mixins.ts` and `registry/lib/toggle-group-mixins.ts`. Each entry's copyable examples live in `registry/examples/<name>-example.tsx`, after shadcn's example of the same name. `bun run controls` serves them all on one page (http://localhost:4403/), and `bun run capture:controls` writes the screenshots in `docs/images/controls/`.

## How they run

| Entry | Element | Works without JavaScript |
| --- | --- | --- |
| Checkbox | `<input type="checkbox">` you render, with `checkbox()` | Yes, except the mixed state and `uncheckedValue`, and a read-only box stays disabled |
| Radio Group | Your `<input type="radio">`s with one name and `radio()`, in your `<div role="radiogroup">` or `<fieldset>` with `radioGroup()` | Yes. A read-only group locks the radios that aren't checked until its script runs, and a controlled group follows its owner once its script runs |
| Switch | `<input type="checkbox" role="switch">` you render, with `switchControl()` | Yes, except `uncheckedValue`, and a read-only switch stays disabled |
| Toggle | Your `<button>` with `toggle()`: `type="button"` and `aria-pressed="true|false"` | Renders its state, but changes it only in the browser |
| Toggle Group | Your `<div>` with `toggleGroup.root()`, `role="group"`, around buttons with `toggleGroup.item()` | Renders its state, but changes it and moves focus only in the browser |

Checkboxes, radios and switches are native form controls. Labels, Space, the radio arrow keys, `name`, `value`, `form`, `required`, `disabled`, form submission and form reset all come from the browser. Checkbox and Switch are mixins, `checkbox()` and `switchControl()`, on the native checkbox you render: they give it its look, draw the check, the mixed state's minus or the switch's thumb in its own `::after`, and add the options' behavior. Apart from `readOnly`, `uncheckedValue`, Checkbox's mixed state and a controlled radio group's `value`, they handle no events, so they need no client entry.

Toggle and Toggle Group are mixins on the buttons and the group element you render (R-1667). They handle clicks and keys, so they work once the browser runs them: inside a client entry of your app, as the examples are. A mixin is never a client entry, and `toggleGroup.Context` holds live children, which the server would render to static HTML inside an entry, so the client entry is yours.

Before the browser runs them, every toggle shows its server-rendered pressed state and every toggle group item is in the tab order. A toggle never submits a form: its type is always `button`.

The mixed state of a checkbox needs the browser too. HTML has an `indeterminate` property but no attribute, and ARIA in HTML forbids `aria-checked` on a native checkbox. So the server renders the checked value, and the box looks and is announced as checked or unchecked until the browser sets the property. That matches what the form submits.

Browsers ignore the `readonly` attribute on checkboxes and radios, so `readOnly` is RemixCN's own. In the browser, a read-only box or switch cancels the click that a press, its label or Space sends, and listens on its own input, so a caller that stops the click from bubbling can't skip it. The browser then puts the old state back and fires no `change` or `input` event. The control stays focusable and says `aria-readonly="true"` and `data-readonly`. That needs the browser to run the mixin, inside a client entry of your app. Checkbox and Switch share it as `readOnlyCheck()` from `registry/lib/read-only.tsx`, which their items install.

So the server renders a read-only box or switch `disabled`, with `aria-readonly="true"` and `data-readonly`, and keeps its enabled look: nothing can change it before the script runs, and once the mixin runs, it takes `disabled` off and cancels the clicks instead. A mixin can't render a second element, and a disabled control submits nothing, so the caller renders the value: a hidden input beside the control, with its name and, while it's checked, its value, and the control itself without a name, so the form gets one entry before and after the script runs. A read-only box whose owner lets the user change it again, as the controls page's locked invoice does, gives the control its name back and drops the hidden input once it's no longer read-only, and owns its `checked` state, so the hidden input follows it. A form's reset puts the box back to its default without a `change` event, so such an owner puts its state back on the form's `reset` event too. Outside a client entry, a read-only box or switch stays disabled: Tab skips it and its label does nothing, and its hidden input submits its value. A disabled control takes no part in validation, so `required` checks nothing until the mixin runs; once it runs, a required read-only control that is unchecked keeps its form from submitting for as long as it stays read-only, since nothing can change it.

A radio group is the element you render, so `radioGroup({ readOnly: true })` can't swap your radios for stand-ins. It says `aria-readonly="true"` and `data-readonly` on the group from the server's HTML on, and once its script runs, it cancels the click that a press, a label or Space sends one of its radios, and moves focus itself on the arrow keys, which would select the radio they reach, wrapping at the ends and mirrored in right-to-left text. Both listen while the event captures through the group, so a caller that stops it on a radio can't skip them. The arrow keys move only to the group's radios that can take focus: they skip a disabled radio, also one in a disabled fieldset, and one that is hidden, not rendered or inside an inert subtree. Before the script runs, and outside a client entry, nothing can cancel the browser's clicks and arrow keys, so pass `readOnly` to each radio too, as `radio({ readOnly: true })`. Until its script runs, a read-only radio that isn't checked renders `disabled` and `data-locked`, without the disabled look: no press, label or arrow key can select it, and the checked radio keeps the group's one Tab stop and submits the value as usual. Once the script runs, the radios render as you wrote them, and the group keeps the selection while focus moves through all of them. Outside a client entry the lock stays, as the controls page's Without a client entry form shows. When you disable the checked radio of a read-only group, no native radio can keep the other options in reach: an enabled one can take the selection before the script runs, and a disabled one takes no focus. So render each of those options as `<button type="button" role="radio" aria-checked="false">` with its `<label for>` and `radio()`, which gives it the radio's look. Each button keeps its name and its own Tab stop, and its press, label, Space, Enter and arrow keys change nothing; it submits nothing, and the disabled radio sends no value. The Without a client entry form's Plan group shows it. Check the value on the server too, as for any read-only field.

A native checkbox submits nothing while it's unchecked, so a form action can't tell an unchecked box from a box the form never had. `uncheckedValue` on a Checkbox or Switch opts in to an off value, as Base UI's does: while the named control is unchecked, the form submits that value under its name, and while it's checked, its usual value, so the action gets exactly one entry either way. An empty string counts as a value. Without `uncheckedValue`, nothing changes. The control's state at the moment the form builds its data decides, whether a click, a reset, a controlled update or a script set it: the shared `registry/lib/unchecked-value.ts` helper adds the entry in the form's `formdata` event, which a submission and `new FormData(form)` both fire. It listens only while the control has an `uncheckedValue`, on the control's form and on the root of its tree, the document or a shadow root. It checks both again after each render, after each change in that tree that can move the control to another form, such as a control or form that moves or leaves the document or a changed `form` or `id` attribute, and whenever it sees a `formdata` event. So a form inside a shadow root or outside the document gets the entry, and so does a form that becomes the control's form without a render, such as one its `form` attribute names that appears later, or one the control moved into that then left the document. One limit remains: the helper learns of a new form owner from a `MutationObserver`, which reports changes only once the running script ends. So when a script moves the control into a form, takes that form out of the document and reads it with `new FormData(form)`, all in one go, that read gets no off entry. A form outside the document can't submit, so a submission never meets this. Read the form before you take it out of the document, or once the browser has reported the change, such as in a later task. Since the entry comes from the control's state when the form builds its data, an `input` or `change` handler that reads the form gets the new value once, as with any native control. A form gets the entry once, also when both listeners see it. The same rules apply as for the checked value: the entry goes to the control's form, also one its `form` attribute names, and a control that is disabled, also through a disabled fieldset, or has no name sends nothing. Other entries under the same name stay, and the off entry comes after the form's other entries. A submission that validation blocks sends nothing. The entry needs the mixin running in the browser, inside a client entry of your app; before that, an unchecked control sends nothing, as a native one does. A read-only control's state can't change, so the hidden input its caller renders beside it carries the off value while it's unchecked, before and after the script runs.

## Composing

None of them forwards props: you render the checkbox, the radios, the buttons and the group element, so your own attributes, `css()`, `on()`, `ref()` and other mixins sit on them beside `checkbox()`, `switchControl()`, `radio()`, `radioGroup()`, `toggle()`, `toggleGroup.root()` and `toggleGroup.item()`.

Native events replace shadcn's change callbacks:

```tsx
import { on } from 'remix/component'

import { checkbox } from './ui/checkbox.tsx'
import { radio, radioGroup } from './ui/radio-group.tsx'
import { onToggleChange, toggle } from './ui/toggle.tsx'
import { onToggleGroupChange, toggleGroup } from './ui/toggle-group.tsx'

<input type="checkbox" mix={[checkbox(), on('change', (event) => save(event.currentTarget.checked))]} />

<div
  role="radiogroup"
  aria-label="Billing period"
  mix={[radioGroup(), on('change', (event) => choose((event.target as HTMLInputElement).value))]}
>
  <label><input type="radio" name="period" value="monthly" mix={radio()} /> Monthly</label>
  <label><input type="radio" name="period" value="yearly" mix={radio()} /> Yearly</label>
</div>

<button aria-label="Bold" mix={[toggle(), onToggleChange((event) => setBold(event.pressed))]} />

<toggleGroup.Context>
  <div aria-label="Status" mix={[toggleGroup.root(), onToggleGroupChange((event) => setFilter(event.value))]}>
    <button mix={toggleGroup.item({ value: 'open' })}>Open</button>
    <button mix={toggleGroup.item({ value: 'paid' })}>Paid</button>
  </div>
</toggleGroup.Context>
```

`ToggleChangeEvent` and `ToggleGroupChangeEvent` bubble, so an ancestor can listen too: `onToggleChange()` and `onToggleGroupChange()` listen on the element they're mixed into. A toggle group's event starts at the pressed item, so `event.target` names it. Both are cancelable: `event.preventDefault()` keeps the current state of an uncontrolled toggle or group, and so does a click handler earlier in the button's `mix` that cancels the press. A controlled one (`pressed`, `value`) changes only when its owner renders the new value.

A controlled checkbox, switch or radio group (`checked`, and for the group also `radioGroup({ value })`) works the same way: its owner reads the `change` event and renders the new value. When the owner keeps the old value, Remix puts a controlled checkbox or switch back, and the radio group checks the radio of its value again. A form reset restores the defaults (`defaultChecked`, `defaultValue`), so a form with controlled controls listens to its `reset` event.

Style a part with `mix={css(...)}`, a `class`, or a rule in `@layer app`, as `AGENTS.md` describes. `toggle()`, `toggleGroup.root()` and `toggleGroup.item()` return their look's rule first, so a `css()` made for your element and mixed in after them wins. `toggleStyles({ variant, size })` returns a toggle's style object, so another element can look like a toggle.

## API

### Checkbox

`checkbox(options)` goes on an `<input type="checkbox">` you render, such as `<input type="checkbox" name="terms" mix={checkbox({ uncheckedValue: 'no' })} />`. It adds `data-slot="checkbox"` unless the input has its own, and takes:

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `indeterminate` | `boolean` | not set | Shows the mixed state. Clicking clears it, as on any checkbox. Leave it out to manage the property yourself. |
| `readOnly` | `boolean` | `false` | Keeps the state as it is while the box stays focusable. The server renders it disabled until the mixin runs, so render its value in a hidden input beside it and give the box no name. `disabled` wins when both are set. See How they run. |
| `uncheckedValue` | `string` | not set: an unchecked box submits nothing | The value the form submits under the box's name while it's unchecked. An empty string is a value too. Needs the browser to run the mixin. See How they run. |

The check and the minus are the input's own `::after`, so a box is one element.

### Radio Group

`radio(options?)` goes on each `<input type="radio">` you render, or on a `<button type="button" role="radio">` that stands in for an option of a read-only group whose checked radio is disabled (see How they run). It gives the radio shadcn's look and draws the dot on the radio's own `::after` with `indicator()`, and adds `data-slot="radio-group-item"`, and `type="radio"` when the input has none. Its name, value, `defaultChecked`, `checked`, `disabled`, `required` and `form` are the input's own, so give every radio of a group the same `name`.

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `readOnly` | `boolean` | `false` | For a radio of a read-only group: until its script runs, it renders `disabled` and `data-locked` while it isn't checked, so the browser can't select it. See How they run. |

`radioGroup(options?)` goes on the element around the radios, such as a `<div>` or a `<fieldset>` with a legend. It lays them out in one column and adds `role="radiogroup"` and `data-slot="radio-group"` when the element has none.

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | not set | The value its owner keeps, for a controlled group. Write the same value as `checked` on the radios: after each change, the group checks the radio of this value again. |
| `readOnly` | `boolean` | `false` | Says `aria-readonly="true"` and `data-readonly`, and once its script runs, keeps the selection while focus still moves. Pass `readOnly` to each `radio()` too. See How they run. |

Each mixin returns its look's rule first, so a `css()` you mix in after it wins.

### Switch

`switchControl(options)` goes on an `<input type="checkbox" role="switch">` you render, such as `<input type="checkbox" role="switch" name="reminders" mix={switchControl({ size: 'sm', uncheckedValue: 'off' })} />`. `switch` is a reserved word in JavaScript, hence the name. It adds `role="switch"`, `data-slot="switch"` and `data-size` unless the input has its own, and takes `size: 'sm' | 'default'` (default `'default'`), and `readOnly` and `uncheckedValue`, as for Checkbox. The input is the track, and the thumb is its own `::after`.

### Toggle

`toggle(options?)` goes on a native `<button>`. Its options:

| Option | Type | Default |
| --- | --- | --- |
| `pressed` | `boolean` | not set: the toggle keeps its own state |
| `defaultPressed` | `boolean` | `false` |
| `variant` | `'default' \| 'outline'` | `'default'` |
| `size` | `'default' \| 'sm' \| 'lg'` | `'default'` |

It renders `type="button"`, `aria-pressed`, `data-slot="toggle"`, `data-state="on|off"`, `data-variant` and `data-size`. The entry also exports `toggleStyles`, `ToggleChangeEvent` (`'remixcn:toggle-change'`, with `pressed`) and `onToggleChange()`. The button's own `disabled` or `aria-disabled="true"` stops it.

Remix UI's `toggle()` makes a switch. RemixCN's follows Base UI's Toggle: a pressed button, not `role="switch"`. For an on and off setting in a form, use Switch.

### Toggle Group

`toggleGroup.Context` holds the state its root and items share and renders nothing. Its props:

| Prop | Type | Default |
| --- | --- | --- |
| `type` | `'single' \| 'multiple'` | `'single'` |
| `value` | `string[]` | not set: the group keeps its own value |
| `defaultValue` | `string[]` | `[]` |
| `disabled` | `boolean` | `false` |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` |
| `loopFocus` | `boolean` | `true` |
| `variant` | `'default' \| 'outline'` | not set: each item keeps its own |
| `size` | `'default' \| 'sm' \| 'lg'` | not set: each item keeps its own |
| `spacing` | `number`, in spacing steps | `2`; `0` joins the items into one bar |

`toggleGroup.root()` goes on the element around the items, usually a `<div>`: `role="group"` unless you give it another role, `data-slot="toggle-group"`, `data-orientation`, `data-spacing`, `data-variant`, `data-size`, `data-multiple` and `data-disabled`, and the roving tab stop.

`toggleGroup.item({ value, variant?, size? })` goes on each native `<button>`: `type="button"`, `value`, `aria-pressed`, `data-slot="toggle-group-item"`, `data-state`, `data-variant`, `data-size`, `data-spacing` and `data-orientation`, and `disabled` while the group is. The group's variant and size win over the item's own. The entry also exports `ToggleGroupChangeEvent` (`'remixcn:toggle-group-change'`, with `value`) and `onToggleGroupChange()`.

### Controls close together

A checkbox, radio or switch takes a press 11px beside it and 7px above and below it. Give bare controls, ones without a visible label between them, that sit closer than that `pressGap(axis, gap)` from `registry/lib/styles.ts` on the element that lays them out: `'inline'` for a row and `'block'` for a column, with its gap. Each control then takes its half of the gap, so a press changes the nearer one, and the outer sides keep their whole reach, in both text directions and without JavaScript. A child that holds such controls, such as a radio group in a row, shares the gap too:

```tsx
let row = css({ display: 'flex', gap: '0.5rem', ...pressGap('inline', '0.5rem') })

<div role="radiogroup" aria-label="Fruit" mix={[radioGroup(), row]}>
  <input type="radio" name="fruit" value="apple" aria-label="Apple" mix={radio()} />
  <input type="radio" name="fruit" value="banana" aria-label="Banana" mix={radio()} />
</div>
```

CSS can't tell how an element lays out its children, so a row names its axis. `radioGroup()` shares the 8px gap of its own column by itself.

## Source and behavior map

Upstream: `apps/v4/registry/bases/base/ui/<name>.tsx`, its example and the `cn-*` classes of `apps/v4/registry/styles/style-vega.css`, for Toggle and Toggle Group `style-nova.css`, at the pinned shadcn/ui commit, and the Base UI parts they wrap (the `behavior` links in `registry/catalog.json`). RemixCN copies no Base UI code: it maps the behavior to the platform.

### Checkbox

| Upstream | RemixCN |
| --- | --- |
| `Checkbox.Root`, a `<span role="checkbox">` beside a hidden input | The caller's visible native checkbox with `appearance: none`, drawn as shadcn's 16px box by `checkbox()` |
| `Checkbox.Indicator` with a check icon | The input's own `::after`, drawn by `indicator()` from `registry/lib/styles.ts`: Lucide's check while `:checked` and its minus while `:indeterminate`, as masks in the foreground color |
| `checked`, `defaultChecked`, `name`, `value`, `form`, `required`, `disabled`, `id` | The native attributes of the input |
| `indeterminate` | The `indeterminate` prop, set as the input's property in the browser (see How they run) |
| `onCheckedChange` | The native `change` event |
| `inputRef` | `mix={ref(...)}` on the input |
| `uncheckedValue` | The same prop. Base UI renders a hidden input while its state says unchecked; RemixCN adds the entry in the form's `formdata` event from the native box's state, so a reset or a script that sets `checked` can't leave a stale value, and for a read-only box the hidden input its caller renders sends it (see How they run). The entry comes after the form's other entries |
| `readOnly`, with `aria-readonly` and `data-readonly` | The same. The box cancels its clicks in the browser, and the server renders it disabled, with its value in a hidden input its caller renders (see How they run) |
| `parent` (Checkbox Group) | Not ported: Checkbox Group isn't a catalog entry. The "Select all" example builds a parent box from `checked` and `indeterminate` |
| `render`, `nativeButton` | Not needed: the control is the native input |
| `data-checked`, `data-unchecked`, `data-indeterminate`, `data-disabled` | The `:checked`, `:indeterminate` and `:disabled` pseudo-classes |
| `data-valid`, `data-invalid` from Base UI's Field | `aria-invalid="true"` and `invalidState`, with an error message the caller links with `aria-describedby` |
| `focus-visible:ring-3`, `aria-invalid:ring-3` | Focus is the theme's 2px outline, which stays in forced colors. An invalid box, radio or switch has shadcn's 3px red ring, and a toggle its red border alone. As in shadcn, a checked, invalid box or radio has the primary border inside that ring in light and the red one in dark. Readers who ask for more contrast get the red border in both |
| `after:-inset-x-3 after:-inset-y-2`, a larger press area | The input's `::before`, from `pressArea` in `registry/lib/styles.ts`, since its `::after` draws the check: 38 by 30px around the 16px box, without paint or JavaScript. Where two areas overlap, the later control takes the press, so share the gap between bare controls that sit closer than 22px side by side or 14px in a column with `pressGap()`, as [Controls close together](#controls-close-together) shows |
| Forced colors | The system draws its own checkbox (`appearance: auto`), mixed state included, and the `::after` draws nothing |

### Radio Group

| Upstream | RemixCN |
| --- | --- |
| `RadioGroup`, a `<div role="radiogroup">` | `radioGroup()` on the element you render, a `<div>` or a `<fieldset>`, with `role="radiogroup"` when it has none. Add `aria-required="true"` yourself beside `required` radios |
| `Radio.Root`, a `<span role="radio">` beside a hidden input | `radio()` on the native `<input type="radio">` you render, with `appearance: none` |
| `Radio.Indicator` with a dot | The dot drawn on the radio's own `::after` by `indicator('dot')`, shown by `:checked`, so there's no indicator element |
| `value`, `defaultValue`, `name`, `disabled`, `required`, `form` | The native attributes of each radio: `checked`, `defaultChecked`, one shared `name`, `disabled`, `required` and `form` |
| `onValueChange` | The native `change` event, which bubbles to the group |
| Controlled `value` | `checked` on the radios and `radioGroup({ value })`. A click unchecks the selected radio before the owner decides. Remix restores only the clicked radio, so a controlled group checks the radio of its value again after each change |
| Keyboard: arrows move and select, Tab enters at the selected radio | The browser's own radio keys. So is the arrow direction in right-to-left text, and what happens at the ends: Chromium and Firefox wrap around, WebKit stays put |
| `readOnly`, with `aria-readonly` on the group and `data-readonly` | `radioGroup({ readOnly: true })` with `radio({ readOnly: true })` on each radio. Once its script runs, the group cancels clicks on its radios, and its arrow keys move focus through the radios that can take it, wrapping at the ends and mirrored in right-to-left text, without selecting one, as Base UI's composite focus does. Before that, the radios that aren't checked stay disabled; see How they run, and a group whose checked radio is disabled renders its other options as buttons with the radio role |
| `inputRef`, `render`, `nativeButton` | `ref()` on the radio, and not needed: the radio is the native input |
| `after:-inset-x-3 after:-inset-y-2`, a larger press area | As for Checkbox. In a group's 8px gap between one-line radios, shadcn's later radio takes the whole gap, so a press 1px under a radio selects the next one. RemixCN's two areas meet in the middle and never overlap, so a press selects the nearer radio and each keeps at least 24px of height. Radios that are direct children of the group share its gap the same way. In a field they meet halfway between the marks too. Rows taller than that, such as ones with text of a larger line height, leave the pixels between the areas free |
| `gap-2` | The same 8px between the choices |
| Forced colors | The radio keeps `appearance: none`: its ring is a border in the text color, gray while disabled, and its dot a disc drawn with a border in the text color |

### Switch

| Upstream | RemixCN |
| --- | --- |
| `Switch.Root`, a `<span role="switch">` beside a hidden input | The caller's native checkbox with `role="switch"`, drawn as shadcn's track by `switchControl()` |
| `Switch.Thumb` | The input's own `::after`, drawn by `indicator('thumb')`. It moves to the inline end with `:checked`, so it moves the other way in right-to-left text |
| `size: 'sm' \| 'default'` | The same, 24 by 14px or 32 by 18.4px |
| `after:-inset-x-3 after:-inset-y-2`, a larger press area | As for Checkbox: 54 by 32.4px around the default track and 46 by 28px around the small one |
| `checked`, `defaultChecked`, `onCheckedChange`, `name`, `value`, `form`, `required`, `disabled`, `id` | As for Checkbox |
| `uncheckedValue` | As for Checkbox |
| `readOnly` | As for Checkbox |
| Forced colors | The track keeps a border, highlighted once checked, and the thumb, drawn with borders in the text color, shows the state by its position |

### Toggle

| Upstream | RemixCN |
| --- | --- |
| `Toggle`, a `<button>` with `aria-pressed` | `toggle()` on the caller's `<button>`: `type="button"` and a literal `aria-pressed="true"` or `"false"`. Remix renders a boolean `aria-pressed` as an empty attribute, so the mixin writes the string |
| `pressed`, `defaultPressed` | The same options of `toggle()` |
| `disabled` | The button's own `disabled`. `aria-disabled="true"` also stops a toggle |
| `onPressedChange` | `ToggleChangeEvent`, bubbling and cancelable, with `onToggleChange()` |
| `value` | The native `value` of the button. It identifies a toggle and is never submitted |
| `variant`, `size` and `toggleVariants` | The `variant` and `size` options, and `toggleStyles()` |
| `aria-pressed:bg-muted` | The muted background alone, as in shadcn. Readers who ask for more contrast also get a 2px bar along the bottom edge, and forced colors draw a thick highlight border there |
| `has-data-[icon=inline-start]` padding | The same: an icon marked `data-icon="inline-start"` or `"inline-end"` tightens its side |
| No border on the default variant | A transparent 1px border inside the same size, which shows an invalid toggle and forced colors |

### Toggle Group

| Upstream | RemixCN |
| --- | --- |
| `ToggleGroup`, a `<div role="group">` | `toggleGroup.Context` for the state, and `toggleGroup.root()` on the caller's `<div>`, with `role="group"`, `data-orientation`, `data-spacing`, `data-variant`, `data-size`, `data-multiple` and `data-disabled` |
| `ToggleGroupItem` | `toggleGroup.item({ value })` on the caller's `<button>` |
| `value`, `defaultValue`, `disabled`, `orientation`, `loopFocus` | The same props of `toggleGroup.Context`. In single mode, pressing the pressed item releases it, as in Base UI |
| `multiple` | `type="multiple"`, as R-1667's judged API names it; `type="single"` is the default |
| `onValueChange` | `ToggleGroupChangeEvent`, bubbling from the pressed item and cancelable, with `onToggleGroupChange()` |
| `variant`, `size`, `spacing` from a React context | The same props of `toggleGroup.Context`, which the items read through Remix's context. The group's variant and size win over an item's own |
| Base UI's composite focus | The shared `rovingFocus` helper of `registry/lib/composite.ts`. One tab stop: the last focused item, else the first pressed, else the first one that can take focus. Left and Right move between those items, mirrored in right-to-left text, with Home and End, and wrap unless `loopFocus` is false. In a vertical group Up and Down move too: Base UI documents them, and shadcn's vertical group takes Left and Right alone. Disabled, inert and hidden items are skipped, also when a component below the group changes them. The tab stop is checked again before Tab moves focus, so a style sheet that hides an item can't keep Tab out. Nested groups keep their own focus |
| Joined items (`spacing={0}`) with `rounded-l-lg`, `border-l-0` | Logical corners and borders, so the bar is also right in right-to-left text |

### Examples

Checkbox, Radio Group and Switch follow the live shadcn Base UI pages' demos in their order, composed of Field, Label and Table as upstream's are (#247): each page's lead, then Checkbox's Invalid, Basic, Description, Disabled, Group, Table and RTL, Radio Group's Description, Choice Card, Fieldset, Disabled, Invalid and RTL, and Switch's Description, Choice Card, Disabled, Invalid, Size and RTL. Existing examples keep their export names and links, and RemixCN's own examples follow the reference's. Three things differ on purpose: an invalid example shows its error message, so color isn't the only sign; a choice card's control takes its title as its name with `aria-labelledby`, not the whole card's text; and the Table's header box shows the mixed state over a partial selection. [`docs/component-parity/`](../component-parity/README.md) holds the comparison. Toggle's "With button" rows and Toggle Group's "With input and select" aren't among the examples. They were left out before Button, Input and Select shipped. Each example shows its state beyond color: checks, dots, thumbs, the pressed bar, and in "Formatting", "Select all" and "Filter" the result itself.

## Accessibility checks

The tests check these in Chromium, Firefox and WebKit, through Playwright:

- Names and states in the accessibility tree before any script runs and after hydration, without hydration errors.
- axe-core's WCAG 2.2 A and AA rules, before and after hydration.
- Labels, Space, Enter, the radio arrow keys, the toggle group's arrow keys, Home, End and Tab.
- Native submission, reset, `required` and `disabled`, and that toggles never submit or add a value.
- `uncheckedValue`: one off entry while a named box or switch is unchecked and its value while checked, an empty string, disabled, unnamed and fieldset-disabled controls, a form named by `form`, a form in a shadow root or outside the document, a form the control moves into that then leaves the document, `input` and `change` handlers that read the form, other entries under the same name, reset, controlled updates, read-only controls, and a submission `required` blocks.
- Read-only controls: the pointer, labels, Space and the radio arrow keys keep their state and fire no change, Tab and the arrow keys still reach them once the script runs, a box or switch stays disabled with its enabled look before then, controlled values still follow the app, and their values submit, through the hidden inputs beside a box or switch, also from outside the form, with and without a script. A read-only radio group holds once its script runs; without one, its locked radios hold the value, and the plan buttons of a group whose checked radio is disabled keep their names and Tab stops in both directions and change nothing.
- Press areas: a press 10px beside or 6px above and below a box, radio or switch changes it, before and after its script runs, one further away doesn't, and a press between two radios selects the nearer one, in rows, as direct children of the group and side by side. A press or a tap between bare controls that share their gap with `pressGap()` changes the nearer one, in both text directions, while the outer sides keep their whole reach.
- The focus ring on every control, also in forced colors, and the forced-colors rendering above.
- Light and dark themes, reduced motion, right-to-left text, and a 320px viewport with text at 200%.

Not checked yet, so not claimed:

- Screen readers: VoiceOver, NVDA, JAWS and TalkBack.
- Real forced-colors modes, such as Windows contrast themes, beyond the browsers' emulation.
