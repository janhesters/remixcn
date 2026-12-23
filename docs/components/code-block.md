# Code Block

Code, terminal output, logs and diffs in a native `<pre>` and `<code>`, with an optional header, line numbers, line variants, tokens from your own highlighter, and a copy button.

- Source: `registry/ui/code-block.tsx`. Needs `registry/lib/clipboard.tsx`, `registry/lib/styles.ts` and `registry/lib/theme.css`. A copy button usually takes `button()` from `registry/ui/button.tsx` for its look.
- Examples: `registry/examples/code-block-example.tsx`. Run them with `bun run code-block-examples`.
- Upstream: shadcn/ui [`code-block.tsx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/ui/code-block.tsx), its [docs](https://ui.shadcn.com/docs/components/base/code-block), and its [examples](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/examples/code-block-example.tsx).

## Usage

```tsx
import { button } from '#remixcn/ui/button.tsx'
import { codeBlock, CodeBlockContent } from '#remixcn/ui/code-block.tsx'

<div mix={codeBlock()}>
  <div mix={codeBlock.header()}>
    <span mix={codeBlock.title()}>Terminal</span>
    <div mix={codeBlock.actions()}>
      <button aria-label="Copy" mix={[button({ variant: 'ghost', size: 'icon-xs' }), codeBlock.copy(output)]} />
    </div>
  </div>
  <CodeBlockContent>{output}</CodeBlockContent>
</div>
```

## How it runs

You render the frame's elements and give them their look with mixins (R-1667): `codeBlock()` on the surface, and `codeBlock.header()`, `codeBlock.title()`, `codeBlock.actions()` and `codeBlock.footer()` on its parts. `CodeBlockContent` and `CodeBlockLine` stay components, since they render the `<pre>`, the `<code>` and the lines from your code or tokens. Every part but the copy button is static HTML: the code, the line numbers, the variants and the scrolling all work without JavaScript.

`codeBlock.copy(text)` handles clicks on the `<button>` you render, so it works once the browser runs it: inside a client entry of your app, as the examples are. Until it runs, and on a page that only renders on the server, the button is disabled. So it never looks ready while a click would do nothing.

## Composition

```text
codeBlock()
├── codeBlock.header()
│   ├── codeBlock.title()
│   └── codeBlock.actions()
│       └── <button> with codeBlock.copy(text)
├── codeBlock.actions() (floating, when there is no header)
├── CodeBlockContent
│   └── CodeBlockLine
└── codeBlock.footer()
```

- **Content.** `CodeBlockContent` takes a string, your highlighter's `tokens`, or `CodeBlockLine` parts. A string renders as one text node, so it stays cheap while code streams in. With `lineNumbers`, a string is split into lines. Use `CodeBlockLine` for line variants.
- **Text, never HTML.** Remix escapes every string, so markup in the code renders as text and never runs. `CodeBlockContent` and `CodeBlockLine` leave out `innerHTML`, so code can't arrive as raw HTML through them.
- **Copying.** `codeBlock.copy(text)` copies its text exactly, line endings and blank lines included. Pass the same text you render. For a diff, pass the patch with a `+`, a `-` or a space before each line, as the Diff example does, since the markers it draws aren't text.
- **Selections.** Line numbers and diff markers are generated content, so a selection leaves them out. Every line ends with a newline, which renders nothing, so a copied selection keeps its line breaks and blank lines. Firefox puts no break between the lines' boxes without it.
- **Floating actions.** Without a header, put the `codeBlock.actions()` element directly inside the `codeBlock()` one. It floats at the top end, on its own surface, and shows while the pointer is over the block, while focus is inside it, on touch screens, and after a refused copy.
- **Actions.** `codeBlock.actions()` holds any buttons. For a wrap toggle, keep the state yourself, pass it to `wrap`, and say it with `aria-pressed="true"` or `"false"`, as the Actions example does.
- **Show more.** Cap the content with a `css()` you pass in `mix`, such as `{ maxHeight: '10rem', overflowY: 'hidden' }`, and put a native button with `button()`, `aria-expanded` and `aria-controls` in the `codeBlock.footer()` element. The Show more example shows it.
- **Height.** Cap the height with `mix={css({ maxHeight: '12rem' })}` on `CodeBlockContent`. The content scrolls inside the block.
- **Streaming.** Render each new value as it arrives. Disable the copy button until the code is complete, and set `aria-busy="true"` on the content meanwhile, as the Streaming example does.
- **Title links.** To link the title to a file, wrap the `codeBlock.title()` element in an `<a href>`. The header lets it shrink.
- **Overrides.** Each part renders `data-slot`, and the block `data-variant` and `data-size`, so an app rule in `@layer app` can target them. Each mixin returns its rule first, so a `css()` you mix in after it wins.

## Highlighting

RemixCN adds no highlighter. Run any highlighter you like, such as on the server or at build time, and pass its tokens to `CodeBlockContent`:

```tsx
import { CodeBlockContent } from '#remixcn/ui/code-block.tsx'
import type { CodeBlockToken } from '#remixcn/ui/code-block.tsx'

// From your highlighter: one flat list, newlines included.
let tokens: CodeBlockToken[] = [
  { text: 'let', color: 'light-dark(#a40e26, #ff7b72)' },
  { text: ' total = ' },
  { text: '42', color: 'light-dark(#0550ae, #79c0ff)' },
  { text: '\n' },
]

<CodeBlockContent lineNumbers tokens={tokens} />
```

For line variants, split them yourself with `splitTokenLines()` and pass each line's tokens to a `CodeBlockLine` with its `variant`.

- A token's text always renders as text.
- A token's `color` may be a hex color, a CSS color function such as `rgb()` or `oklch()`, a named color, `var(--token)`, or `light-dark()` of two of those. `light-dark()` follows the color scheme and `data-theme`. Any other value is dropped and the text keeps the block's color, so a token can't add other styles, end the style attribute, or load a URL.
- `tokens` and `splitTokenLines()` split a flat list at newlines, keeps each piece in its color, and drops one trailing newline. It reads `\r\n` and `\r` too, also when a highlighter splits `\r\n` across two tokens, so the lines match the same code as a string. `splitCodeLines()` does the same for a string.
- Check your colors: on a removed or highlighted line they must still reach 4.5:1. The examples darken GitHub's light keyword red for that.
- You can also pass your own nodes as `CodeBlockLine` children. Remix escapes their text too.

## API

### `codeBlock(options?)`

Mixins for the element that holds the block, such as a `<div>`. Its options:

| Option | Type | Default | What it does |
| --- | --- | --- | --- |
| `variant` | `'default' \| 'destructive'` | `'default'` | The tone: destructive for errors and failed output |
| `size` | `'default' \| 'sm'` | `'default'` | `sm` has tighter padding and smaller text, for tool output |

Renders `data-slot="code-block"`, `data-variant` and `data-size`.

### `codeBlock.header()`, `codeBlock.title()`, `codeBlock.actions()`, `codeBlock.footer()`

Mixins for any element, which render its `data-slot` as a default: `code-block-header`, `code-block-title`, `code-block-actions` and `code-block-footer`. A title's icon sits inline before its text; a long title wraps.

### `CodeBlockContent`

Takes every prop of a `<pre>` but `innerHTML`, and:

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `children` | string or `CodeBlockLine` parts | | The code |
| `tokens` | `CodeBlockToken[]` | | Your highlighter's tokens for the whole code, one `CodeBlockLine` per line. Takes the place of children |
| `wrap` | `boolean` | `false` | Wraps long lines instead of scrolling |
| `lineNumbers` | `boolean` | `false` | Numbers each line. A string is split into lines |
| `startLine` | `number` | `1` | The number of the first line. A fraction is cut to a whole number; `NaN` and infinity count as `1` |
| `tabIndex` | `number` | `0` | Makes the content a tab stop, so keyboard users can scroll it. Pass `-1` to remove it |
| `dir` | `string` | `'ltr'` | Code reads left to right, also on a right-to-left page |

Renders `data-slot="code-block-content"`, and `data-wrap` and `data-numbered` when set. The `<code>` inside has `data-slot="code-block-code"`.

### `CodeBlockLine`

Takes every prop of a `<span>` but `innerHTML`, and:

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `variant` | `'default' \| 'added' \| 'removed' \| 'highlighted'` | `'default'` | Added and removed lines show a `+` or `−` marker as well as a tint |
| `tokens` | `CodeBlockToken[]` | | The line's highlighted tokens. Takes the place of children |

Renders `data-slot="code-block-line"` and `data-variant`, with the text in `code-block-line-content` and each token in `code-block-token`.

### `codeBlock.copy(text, options?)`

Mixins for the native `<button>` you render, after your own, such as `button()` for its look. The behavior is `clipboardCopy()` from `registry/lib/clipboard.tsx`, which installs with Code Block and works on any button:

| Argument or option | Type | Default | What it does |
| --- | --- | --- | --- |
| `text` | `string` | required | The exact text to copy |
| `copiedLabel` | `string` | `'Copied'` | The status after a copy, and the name of a button you named with `aria-label` |
| `failedLabel` | `string` | `"Couldn't copy"` | The status when the browser refuses the copy, and the name of a button you named with `aria-label` |
| `resetKey` | `string \| number` | `text` | What the feedback belongs to: a change clears it. Keep it the same for text that grows, as AI Message does while a reply streams |

- It makes the button `type="button"`, so it never submits or resets a form, and `data-slot="code-block-copy-button"`.
- Name the button with `aria-label`, such as `'Copy install command'`, or with its own text.
- An empty button draws the copy icon in CSS, a check while copied and an alert after a refused copy, with a system color in forced colors. A button with content of its own draws nothing.
- It shows the copied state, `data-copied`, only once the clipboard confirms the write, and for two seconds (`codeBlockCopiedDuration`).
- When the browser refuses, or the page has no clipboard, such as on plain http, it shows `data-copy-failed` until the next copy or new text.
- One visually hidden live region, `data-slot="copy-status"` with `role="status"`, `aria-live="polite"` and `aria-atomic="true"`, at the end of the body, or of the modal dialog around the button, since a modal dialog makes the rest of the page inert, says "Copied" or "Couldn't copy" for every copy button, in the language the button's `lang` ancestor names, so a button needs no status child. Each copy clears it first, so a second copy is announced again. It's there while a copy button is, and goes with the last one.
- Your mixins before it run first, so `event.preventDefault()` in a click handler cancels the copy. A disabled button copies nothing.
- New text drops the copied or failed state and its timer. An answer from the clipboard for an earlier click or earlier text, and a timer after removal, change nothing.

### Also exported

`splitCodeLines()`, `splitTokenLines()`, `codeBlockCopiedDuration`, and the lists `codeBlockVariantNames`, `codeBlockSizes` and `codeBlockLineVariantNames`. The types are `CodeBlockToken`, `CodeBlockOptions`, `CodeBlockContentProps`, `CodeBlockLineProps`, `CodeBlockCopyOptions`, `CodeBlockVariant`, `CodeBlockSize` and `CodeBlockLineVariant`.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `CodeBlock` with `variant` and `size` | `codeBlock({ variant, size })` on your element | With more contrast, `dark:bg-input/30` becomes 15% of `--input`; see below |
| `CodeBlockHeader`, `CodeBlockTitle`, `CodeBlockActions`, `CodeBlockFooter` | `codeBlock.header()`, `.title()`, `.actions()` and `.footer()` on your elements, with the same data attributes | The title wraps instead of truncating |
| `CodeBlockContent` with `wrap`, `lineNumbers`, `startLine`, `tabIndex={0}`, `dir="ltr"` | Same props and defaults | Drops `innerHTML`. Reads `\r\n` and `\r` as line breaks. A `startLine` that isn't a whole number can't write a style |
| `CodeBlockLine` with `added`, `removed`, `highlighted` | Same variants and markers | Every line ends with a newline. Upstream puts one only in empty lines, so Firefox selections join the lines |
| `CodeBlockCopyButton`, a ghost `icon-xs` Button | `codeBlock.copy(text)` on your `<button>`, with `button()` for the look | See the copy rows below. The icon is drawn in CSS, so the copied state swaps no child |
| `navigator.clipboard.writeText(value)`, then `setCopied(true)` | Same write; the copied state waits for it | |
| `.catch(() => {})` | A visible alert icon, the name and status "Couldn't copy", and floating actions that stay visible | New: the brief asks to report a refused copy |
| `aria-label={copied ? "Copied" : "Copy"}` and a polite live region | The same name change on a button you named with `aria-label`, and one shared `role="status"` region in the body or the modal dialog around the button, with your own labels and a cleared status before each copy | |
| The 2-second `setTimeout` in a `useEffect` | A timer in setup scope, cleared on removal (`handle.signal`) and on a new value | Late clipboard answers are dropped too |
| `onClick` and `...props` on the Button | Your own `<button>` and mixins | Your click handler can cancel the copy. `type` is always `button` |
| — | Disabled until it runs in the browser | New: a server-only page shows it disabled rather than dead |
| `useHighlightedCode(code, language)` and `lib/highlighter.tsx` (Shiki) | `CodeBlockContent`'s `tokens`, or `CodeBlockLine`'s with `splitTokenLines()` | Not ported: Shiki is a package. Bring any highlighter's tokens. The catalog's `highlighter` and `use-highlighted-code` helpers are marked not shipped |
| `highlightCode()` on the server | Run your highlighter on the server and pass its tokens | Tokens serialize to JSON, so a client entry can take them as props |
| ANSI colors (`"ansi"`) | The Terminal Output example reads the escape codes into tokens itself | Not a part: bring your highlighter's ANSI support, or read the codes as the example does. Colors don't carry from one line to the next, as in the reference |
| `scroll-fade-x`, `data-wrap:scroll-fade-y` | `scrollFade('x')`, and `scrollFade('y')` while wrapped, from `styles.ts` (#443) | An edge fades only while more code lies beyond it. Where a browser has no scroll-driven animations, such as Firefox, nothing fades, where shadcn fades both edges at rest. Code also shows whole while it has keyboard focus, and in forced colors |
| `scrollbar-thin` | `scrollbar-width: thin` | |
| `has-[…:focus-visible]:ring-3` on the block | The theme's 2px outline around the block while its content has keyboard focus | Stays visible in forced colors |
| `[[data-slot=code-block]>&]:*:[button]:bg-background ring-1` | The floating actions get the surface and ring instead of each button | So a caller's own buttons sit on it too, and no rule depends on render order |
| `pointer-coarse:opacity-100` | `(hover: none), (pointer: coarse)` | |
| `content: counter(line) / ''` for line numbers | Same, behind `@supports` | Screen readers skip the numbers |
| `group-data-[size=sm]` and `group-has-data-[slot=…]` classes | Each part's own rule reacts to its block's attributes | |
| Docs: Demo, Basic, Header, Actions, Floating Actions, Line Numbers, Start Line, Wrap, Highlighted Lines, Diff, Height, Show More, Max Height, Size, Destructive, Trace, Tabs, Message, Typeset, RTL, Syntax Highlighting, Languages, Terminal Output, Markdown | `CodeBlockDemo` (the lead), `CodeBlockPlain`, `CodeBlockWithHeader`, `CodeBlockWithActions`, `CodeBlockFloatingActions`, `CodeBlockLineNumbers`, `CodeBlockStartLine`, `CodeBlockWrap`, `CodeBlockHighlightedLines`, `CodeBlockDiff`, `CodeBlockHeight`, `CodeBlockShowMore`, `CodeBlockMaxHeight`, `CodeBlockSmall`, `CodeBlockDestructive`, `CodeBlockTrace`, `CodeBlockTabs`, `CodeBlockMessage`, `CodeBlockTypeset`, `CodeBlockRtl`, `CodeBlockHighlighted`, `CodeBlockLanguages`, `CodeBlockTerminalOutput`, `CodeBlockMarkdown` | In the reference's order (#255). The code is invented Remix code and output, not the reference's React and Next.js snippets. Syntax Highlighting and Languages use hand-written tokens, Terminal Output reads its escape codes into tokens, and Markdown splits the reply's paragraphs and fences itself, without Streamdown, and streams from a timer instead of the AI SDK. Markdown starts complete; Replay streams it again |
| Examples: Empty, Small Destructive, Wrap and Line Numbers, Diff Wrap and Highlighting, Header Edges, Single Line and Empty, Small Combinations, Streaming | `CodeBlockEmpty`, `CodeBlockSmallDestructive`, `CodeBlockWrapLineNumbers`, `CodeBlockDiffWrap`, `CodeBlockHeaderEdges`, `CodeBlockSingleLine`, `CodeBlockSmallCombinations`, `CodeBlockStreaming` | Streaming starts complete; Replay streams it again |
| Examples: Card and Dialog, Chat Answer | Not yet | They are the reference's example file, not its docs |
| — | `CodeBlockUntrusted`, `CodeBlockInForm` | Untrusted output as text, and a copy button in a form |

### Where it looks different from shadcn

The sizes are Nova's: 12px around the header, code and footer, 10px in the small size, 14px title icons, and floating actions 8px from the corner, 6px in the small size (#1537).

- **Titles wrap** instead of truncating, so a narrow screen or large text still shows the whole file name.
- **The dark block tint with more contrast** is 15% of `--input`, not 30%. That `--input` is lighter, to reach 3:1 as a border, so 30% would equal `--muted` and hide highlighted and added lines.
- **Removed lines with more contrast** draw their `−` marker in red mixed with a quarter of `--foreground`, and their line numbers in `--muted-foreground` with a fifth of `--foreground`, to reach 4.5:1 on the red tint.
- **Floating actions** sit on one shared surface instead of a surface per button.
- **The scroll fade** steps aside where it would hide something: without scroll-driven animations, in forced colors, and while the code has keyboard focus.
- **In forced colors**, marked lines keep a bar at their start, since the tints disappear there, and the `+` or `−` sits right beside it, clear of the code.

## Accessibility checks

Automated, in Chromium, Firefox and WebKit (`bun run test`, `test:browser`, `test:e2e`):

- Markup in the code, in lines and in tokens renders as text and never runs, also without JavaScript. Token colors that could add styles or load a URL are dropped.
- The copy button copies the exact value, line endings and blank lines included; Chromium's real clipboard reads it back.
- It shows and announces "Copied" only after the write succeeds, announces "Couldn't copy" when it's refused or there's no clipboard, clears the status before each copy, and goes back after two seconds.
- A new value drops the copied state and its timer; late answers for an earlier click or value change nothing; removal clears the timer.
- It copies with a click, Enter or Space, never submits or resets its form, copies nothing while disabled, and lets a caller's click handler cancel the copy. Several copy buttons keep their own state.
- Without JavaScript, and outside a client entry after hydration, copy buttons are disabled.
- Floating actions show on hover, when focus is inside the block, on touch screens, and after a refused copy; keyboard users reach them with Tab.
- The content is a tab stop that scrolls with the arrow keys; long code scrolls inside the block, and wrapped code doesn't scroll.
- Long lines fade at the side with more code beyond it, at the start, midway and at the end, also in right-to-left text, where code stays left to right; wrapped code with a capped height fades at the top and bottom it scrolls past, and code that fits doesn't fade. The code shows whole while it has keyboard focus, and without scroll-driven animations.
- A selection of numbered and diff lines copies without numbers or markers and keeps blank lines.
- Changing props, streaming code, Show more (`aria-expanded`, `aria-controls`) and the wrap toggle (`aria-pressed`) update in place.
- Code, titles, line numbers, diff markers and the examples' tokens are 4.5:1 or more in both themes with more contrast; highlighted and added lines differ from the block in both.
- A focus ring shows around the block while its code has keyboard focus, also in forced colors; marked lines keep a bar in forced colors.
- Floating actions fade with the motion tokens, and not at all for reduced motion.
- The header and floating actions mirror in right-to-left text, while code and line numbers stay left to right.
- The page fits 320px without scrolling sideways, with normal text and at 200%.
- axe-core finds no WCAG 2.2 A or AA violations on the example page, before and after a copy.

Not checked, so not claimed:

- Screen readers (NVDA, JAWS, VoiceOver, TalkBack) weren't tested, so how they announce the status, the changing button name, and generated line numbers and markers is unverified.
- Safari itself wasn't run, only Playwright's WebKit in CI. Forced colors were emulated in Chromium and Firefox, not tested in Windows. Reading the real clipboard back was checked in Chromium only; Firefox and WebKit copy through a recording stub.
- Copying a selection was checked through `Selection.toString()`, not through the system clipboard.
- The touch-screen rule was checked where the engine's touch emulation matches `(hover: none), (pointer: coarse)`, and otherwise only as a rule in the style sheet. No real touch device was tested.
- The copy button's `icon-xs` size is 24px, the WCAG 2.2 AA minimum. Pass a larger `size` for touch-first screens.
- This isn't an accessibility certification.
