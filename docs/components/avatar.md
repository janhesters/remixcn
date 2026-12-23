# Avatar

Shows a person or an entity as an image, with a fallback while the image loads or when it fails, a corner badge, groups and a count.

- Source: `registry/ui/avatar.tsx`. Needs `registry/lib/theme.css`, `registry/lib/image-status.ts` and `registry/lib/state.ts`.
- Examples: `registry/examples/avatar-example.tsx`. Run them with `bun run display-examples`.
- Upstream: shadcn/ui [`avatar.tsx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/ui/avatar.tsx), its [docs](https://ui.shadcn.com/docs/components/base/avatar), and [Base UI Avatar](https://base-ui.com/react/components/avatar.md).

## Usage

```tsx
import { avatar } from '#remixcn/ui/avatar.tsx'

<span mix={avatar()}>
  <img src="/avatars/ada.png" alt="Ada Lovelace" mix={avatar.image()} />
  <span mix={avatar.fallback()}>AL</span>
</span>
```

## API

You render each element; its mixin gives it the look and a `data-slot`. A `data-slot` you set yourself stays. Each mixin returns its look's rule first, so a `css()` made for your element and mixed in after it wins.

### `avatar(options?)`

On a `<span>` of a fixed size. `size` is `'default'` (2rem), `'sm'` (1.5rem) or `'lg'` (2.5rem). It writes `data-slot="avatar"`, `data-size` and `data-image-root`, which takes the image's status, so CSS picks what shows without a Context or a render.

### `avatar.image()`

On your native `<img>`. Its `src`, `alt`, `srcset`, `sizes`, `loading` and `referrerpolicy` stay yours.

- **Server HTML.** The image is in the HTML with its alt text, so the browser loads it at once and paints it over the fallback, also without JavaScript. Until a script reads that it loaded, it's `aria-hidden` and the fallback names the avatar, so a failed image shows the fallback and the avatar reads one name.
- **In the browser.** Inside your client entry, `imageStatus()` from `registry/lib/image-status.ts` reads the element's own `complete` and `naturalWidth`, when it starts, after each `load` and `error`, and when a source attribute changes, also for an image that loaded or failed before hydration. It writes `data-image-status`, `loading`, `loaded` or `error`, on the image and the avatar. A loading image waits unseen while the fallback names the avatar, a loaded one shows with its alt text and the fallback hides, and a failed one hides, so no broken image or alt text shows. Because it reads the element, not the event, a late `load` event for a source it no longer shows can't mark it loaded. Removing the image or its mixin takes the status off both, so the fallback shows again.
- **Events.** Each status bubbles from the `<img>` as `AvatarStatusEvent`, with `status`. `onAvatarStatus(handler)` listens for it on the avatar or any element around it. The status is the browser's, so canceling it changes nothing.
- **Where it runs.** On a page that only renders on the server, the image shows; when it fails, its alt text is transparent and the fallback shows.

### `avatar.fallback(options?)`

On a `<span>` that shows while the image loads, when it fails, or when there is no image. `delay`, in milliseconds, keeps it hidden that long each time it shows, with a CSS animation, so a fast image doesn't flash it first. A `style` you pass stays yours.

### `avatar.badge()`

On a `<span>` dot in the end corner, such as a presence status. It says nothing to assistive technology by itself: give it `role="img"` and `aria-label="Online"`, or text. An icon inside shows in the default and large sizes.

### `avatar.group()` and `avatar.groupCount()`

`avatar.group()` overlaps the avatars in an element, each with a ring in the page color. `avatar.groupCount()` marks an element for the people left out, such as `+3`, at the size of the group's avatars. Give it text that makes sense read aloud, such as a visually hidden "and 3 more people".

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| Base UI `Avatar.Root` with `size` | `avatar({ size })` on your `<span>` | The image writes its status on the root as `data-image-status`, and CSS shows the fallback, in place of a Context |
| Base UI `Avatar.Image` preloads with `new Image()` and renders only once loaded | `avatar.image()` on your `<img>`, which is always in the HTML | So the image shows without JavaScript and loads before hydration. Hidden while it loads after the script reads it, and when it fails |
| `onLoadingStatusChange` | `onAvatarStatus()`, a bubbling `AvatarStatusEvent` | Runs in the browser |
| `keepMounted` | Always on | |
| `Avatar.Fallback` with `delay` (a timer) | `avatar.fallback({ delay })` (a CSS animation) | Under the image, which covers it until a script reads its status, and hides once it loaded |
| `render` | Not needed | You render the elements |
| `AvatarBadge`, `AvatarGroup`, `AvatarGroupCount` | `avatar.badge()`, `avatar.group()`, `avatar.groupCount()` | Positioned with logical properties, so the badge sits in the end corner in right-to-left text |
| Root `after:` border with `mix-blend-darken` | A border in `--foreground` at 10% | Follows `data-theme`, which a blend mode keyed to `dark:` can't |
| Group `-space-x-2` and `ring-2 ring-background` | The avatar's own rule reacts to the group | |
| Docs: Demo, Basic, Badge, Badge with Icon, Avatar Group, Group Count, Group with Icon, Sizes, Dropdown, RTL | `AvatarDemo`, `AvatarBasic`, `AvatarWithBadge`, `AvatarBadgeWithIcon`, `AvatarGroupExample`, `AvatarGroupCountExample`, `AvatarGroupWithIcon`, `AvatarSizes`, `AvatarDropdown`, `AvatarRtl`, in that order | Invented people with drawn portraits replace the photos. A badge and a count carry a name, and the Dropdown uses RemixCN's Dropdown Menu |
| — | `AvatarFallbacks`, `AvatarPicker` | A failed image, no image, a delayed fallback, and a changing source |

## Accessibility checks

Automated:

- Server HTML: the image keeps its alt text, with `aria-hidden` and no status, and the fallback is in the markup.
- On a plain `<img>`, in Chromium, Firefox and WebKit: `avatar.image()` writes the status, sends `AvatarStatusEvent` from the image, and takes the status off the image and the avatar when it's removed.
- In Chromium, Firefox and WebKit: a loaded image is named by its alt text and the fallback hides; a loading one waits behind the fallback; a failed one hides and the fallback shows; server HTML of an image that loaded or failed before hydration shows the right part; a changed source is followed both ways; a late `load` event for a replaced image or an earlier source changes nothing; removing the image brings the fallback back; each instance keeps its own status through renders; the box keeps its size.
- Without JavaScript, each avatar reads one name, its fallback's; a photo paints over the fallback, a failed one shows it, and the box keeps its size.
- Fallback and count text are 4.5:1 or more in both themes with more contrast. The badge stays visible in forced colors and sits in the end corner in right-to-left text.

Not checked, so not claimed: screen readers weren't run. This isn't an accessibility certification.
