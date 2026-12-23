# Attachment

A file or an image attached to a message or a form: its media, name and details, its upload state, and actions such as Remove.

- Source: `registry/ui/attachment.tsx`. Needs `registry/lib/theme.css`, `registry/lib/styles.ts`, `registry/lib/image-status.ts`, `registry/lib/state.ts` and `registry/ui/button.tsx`.
- Examples: `registry/examples/attachment-example.tsx`. Run them with `bun run conversation-examples`.
- Upstream: shadcn/ui [`attachment.tsx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/ui/attachment.tsx) and its [docs](https://ui.shadcn.com/docs/components/base/attachment).

## Usage

```tsx
import { attachment } from '#remixcn/ui/attachment.tsx'

<div mix={attachment({ state: 'idle' })}>
  <div mix={attachment.media({ variant: 'image' })}>
    <ImageIcon />
    <img alt="" mix={attachment.image({ file })} />
  </div>
  <div mix={attachment.content()}>
    <span mix={attachment.title()}>{file.name}</span>
    <span mix={attachment.description()}>PNG · 820 KB · Ready to send</span>
  </div>
  <div mix={attachment.actions()}>
    <button aria-label={`Remove ${file.name}`} mix={[attachment.action(), on('click', remove)]}>
      <XIcon />
    </button>
  </div>
</div>
```

## API

You render each element; its mixin gives it the look and a `data-slot`. A `data-slot` you set yourself stays. Each mixin returns its look's rule first, so a `css()` made for your element and mixed in after it wins.

| Mixin | On | Notes |
| --- | --- | --- |
| `attachment(options?)` | A `<div>` | `state`: `'idle'`, `'uploading'`, `'processing'`, `'error'` or `'done'` (default). `size`: `'default'`, `'sm'` or `'xs'`. `orientation`: `'horizontal'` (default) or `'vertical'`. Writes `data-state`, `data-size` and `data-orientation` |
| `attachment.group()` | A `<div>` | A row that scrolls sideways and snaps to each attachment. Give a row without controls `tabIndex={0}`, `role="group"` and an `aria-label` |
| `attachment.media(options?)` | A `<div>` | `variant`: `'icon'` (default) or `'image'`. An image covers the icon next to it and dims until the state is `idle` or `done` |
| `attachment.image(options?)` | Your `<img>` | Its `src`, `srcset` and `alt` stay yours; Remix requires `alt`. `file`: a `Blob` it previews through an object URL, in the browser only. Inside your client entry, it writes `data-image-status`, `'loading'`, `'loaded'` or `'error'`, hides a failed image, and sends each status as a bubbling `AttachmentStatusEvent`, which `onAttachmentStatus(handler)` hears. The status is the browser's, so canceling it changes nothing |
| `attachment.content()` | A `<div>` | Takes the room the card has. On a card too narrow for 6rem beside the media, it wraps onto its own line |
| `attachment.title()` | A `<span>` | The name. Shimmers while `uploading` or `processing`, keeping 4.5:1 through the sweep with more contrast; still for reduced motion and in forced colors |
| `attachment.description()` | A `<span>` | The type, the size, the progress or why it failed. Red in the `error` state |
| `attachment.actions()` | A `<div>` | Above the trigger. Over the top end of a vertical attachment, with a surface of its own over an image |
| `attachment.action(options?)` | Your `<button>` | shadcn's ghost icon Button: `button()` with `variant: 'ghost'` and `size: 'icon-xs'` by default, and every `button()` option. `type="button"` unless you say otherwise |
| `attachment.trigger()` | Your `<a>` or `<button>` | Covers the card, under the actions. A `<button>` gets `type="button"`; a link keeps its `href`. Name it with `aria-label` |
| `safeAttachmentUrl(value)` | A string or `undefined` | Keeps `http:`, `https:`, `blob:` and relative URLs, and drops everything else, such as `javascript:`, `data:` and `file:` URLs |

`attachmentStates`, `attachmentSizes` and `attachmentOrientations` list the options.

## Composition

- **State in text.** The dashed border, the shimmer and the red aren't enough on their own. Say the state in `attachment.description()`, such as "Uploading · 64%" or "Upload failed: larger than 25 MB". For a state that changes, announce it in a status outside the card, as the Upload example does.
- **Labels.** Name every icon action with the action and the file, such as `aria-label="Remove report.pdf"`, and the trigger with what it opens, such as "Preview report.pdf".
- **Focus after a change.** When an action removes its own button, move focus to the control that takes its place once the update is on the page: `await handle.update()`, then `focus()`. The Files, Triggers, Composer and Upload examples do so.
- **Local previews.** `attachment.image({ file })` creates one object URL per file, in the browser only, and releases it when the file changes or the mixin leaves the page. A load or error that arrives later changes nothing. The server writes no source for a file, so put an icon beside it.
- **Failed images.** Put an icon next to the image. Once the script reads it, a failed image hides, so the icon shows instead of a broken picture. The server writes no status, so the image shows before hydration; without JavaScript, a broken image's alt text is transparent, so it doesn't draw over the icon.
- **Uploads.** Attachment never uploads, fetches or downloads by itself. Your code sets `state` and the description, and cancels its own work: the Upload example stops its timers with an `AbortController` on Cancel, on Remove, and when it leaves the page. The Composer example uploads nothing until its form is sent, and removes a file from the file input too.
- **Triggers.** Use `attachment.trigger()` on an `<a>` to open the file, on a `<button>` with `dialog.trigger()` and `data-slot="attachment-trigger"` to open a Dialog, as the Triggers example does, or on a plain `<button>` for a click handler of your own.

### URL handling

File names, details and URLs that come from users are data. Remix escapes text, so a name such as `"><img src=x onerror=alert(1)>` shows as text. A link runs whatever URL it gets, so pass a user's URL through `safeAttachmentUrl()` and render no link when it returns `undefined`, as the Untrusted example does. The examples use only invented local content: inline SVG images, a made-up text file the fixture serves at `/files/contract-review.txt`, `#` links on the page, and `blob:` URLs for files you pick.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `Attachment` with `state`, `size`, `orientation` | `attachment({ state, size, orientation })` | Same data attributes, and the measures of shadcn's Nova style (#1528). A card with media has the same padding on every side, 8, 6 or 4px by size; one with only text has 2px more at each side |
| `has-[>a,>button]:hover:bg-muted/50` | Same, for a trigger | |
| `focus-within:ring-1` on the card, `outline-none` on the trigger | The theme's 2px outline on the card while the trigger has keyboard focus | Stays visible in forced colors. In a group, it sits inside the card, since the row clips at its first and last card. Actions keep their own ring |
| `AttachmentMedia` `variant` | `attachment.media({ variant })` | The image covers an icon behind it, absolutely positioned |
| `<img>` in the media | Your `<img>` with `attachment.image()` | New: a local file preview that releases its object URL, a hidden failed image, and status from the element through `imageStatus()`, so a late event for a replaced source changes nothing |
| `AttachmentTitle` `truncate` with `shimmer` (`attachment.title()`) | Wraps, with `shimmer()` from `styles.ts` | So a long name shows in full and the actions stay in view |
| `AttachmentDescription` `truncate`, `text-destructive/80` | Wraps; with more contrast, red mixed with 25% `--foreground` | Reaches 4.5:1 there |
| `AttachmentContent` `flex-1 min-w-0` | Also a minimum of 6rem | So a narrow card with large text wraps instead of squeezing the name |
| `AttachmentActions` `z-20` | Same; vertical actions get a `--card` surface over an image | Keeps the icons visible over a photo. Over an icon there's no surface, as in shadcn |
| `AttachmentAction` on Button | `attachment.action()` with `button()` | |
| `AttachmentTrigger` with `render` | `attachment.trigger()` on your own element | Same area: the whole card, its corners too, apart from the actions. A `<button>` shows the browser's arrow, as shadcn's does, and a link the hand |
| `AttachmentGroup` `scroll-fade-x scrollbar-none` (`attachment.group()`) | `scrollFade('x')` from `styles.ts` (#443) and a thin scrollbar | The fade follows the text's direction and shows only where more attachments lie beyond an edge. Without scroll-driven animations, in forced colors, and while an attachment has keyboard focus, nothing fades, so the scrollbar still shows that the row scrolls. The row has shadcn's padding, 4px above and below, so its first card lines up with the row's edge |
| `left`/`right` positions | Logical insets | Mirrors in right-to-left text |
| — | `safeAttachmentUrl()` | New: drops URLs that could run script |
| Docs: the demo, Image, States, Sizes, Group, Trigger, in that order and with the same text | `AttachmentDemo`, `AttachmentImages`, `AttachmentStates`, `AttachmentSizes`, `AttachmentScrollableGroup`, `AttachmentTriggers` (#254) | Plus `AttachmentFiles`, `AttachmentContentOnly`, `AttachmentImagePicker`, `AttachmentUntrusted`, `AttachmentComposer`, `AttachmentUpload` and `AttachmentRtl`. Images are invented inline SVG drawings, not photos. A browser won't open such a data URL in a tab of its own, so each Image card opens its image in a dialog instead of a new tab. Trigger adds a card that opens a file from a link and downloads it, and the group is a named `group`. Group's Remove removes the card, where shadcn's does nothing, and hands focus to the next card, or to the group once it's empty |
| Example: `DialogTrigger render={<AttachmentTrigger />}` | `<button data-slot="attachment-trigger" mix={[attachment.trigger(), dialog.trigger()]}>` | The Dialog trigger writes its own `data-slot`, so the example names the attachment's |

## Accessibility checks

Automated: server HTML escapes names and details and drops unsafe URLs, and keeps an image's source and alt text without a status; on plain elements, `attachment.image()` writes and removes its status, announces it, and swaps and releases a file's object URL, and `attachment.trigger()` makes a focusable link without a `type`; actions and triggers are `type="button"` before JavaScript runs; the composer posts its files without JavaScript; Remove moves focus to the next file or to Restore; a failed image hides and its icon shows, also after a replaced image; a local preview releases its object URL when it's replaced or removed and reports nothing afterwards; a canceled or removed upload makes no more progress; the card shows a focus ring around a focused trigger, also in forced colors, and inside the card in a group; a Dialog opened from the card returns focus to its trigger; text reaches 4.5:1 in both themes with more contrast; the shimmer keeps 4.5:1 through the sweep with motion on, stops for reduced motion, and leaves the text readable in forced colors; actions mirror in right-to-left text; the page passes axe-core's WCAG 2.2 A and AA rules and fits 320px with text at 200%, with every remove action inside its card. This isn't an accessibility certification.

Manual gaps: screen reader announcements of the upload status and the composer's file count were not checked with a screen reader, only through their `role="status"` regions. Touch scrolling of a group and Windows High Contrast themes other than Chromium's emulation were not checked.
