import * as examples from '../../../../../registry/examples/avatar-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'avatar',
  keywords: ['profile', 'image', 'picture', 'initials', 'fallback', 'user', 'group'],
  usage: `import { avatar } from '#remixcn/ui/avatar.tsx'

<span mix={avatar()}>
  <img src="/avatars/ada.png" alt="Ada Lovelace" mix={avatar.image()} />
  <span mix={avatar.fallback()}>AL</span>
</span>`,
  usageNotes: () => (
    <P>
      You render the elements, and the mixins give them the avatar's look. The image's <Code>src</Code>,{' '}
      <Code>alt</Code>, <Code>srcset</Code>, <Code>sizes</Code> and <Code>loading</Code> stay yours. Once your client
      entry runs, the image writes <Code>data-image-status</Code> on itself and the avatar, and CSS shows the fallback
      while it loads and when it fails, with no Context. <Code>onAvatarStatus()</Code> hears each status.
    </P>
  ),
  examples: {
    module: examples,
    titles: { AvatarGroupCountExample: 'Group count', AvatarGroupWithIcon: 'Group with icon' },
    // Base UI's order, for the demos it shows too.
    order: [
      'AvatarBasic',
      'AvatarWithBadge',
      'AvatarBadgeWithIcon',
      'AvatarGroupExample',
      'AvatarGroupCountExample',
      'AvatarGroupWithIcon',
      'AvatarSizes',
      'AvatarDropdown',
      'AvatarRtl',
    ],
  },
  accessibility: () => (
    <List>
      <li>
        The <Code>alt</Code> text stays yours. A loaded image is named by it, and the fallback hides. Until then, the
        image is <Code>aria-hidden</Code> and the fallback names the avatar, so each avatar reads one name.
      </li>
      <li>Fallback and count text are 4.5:1 or more in both themes when a reader asks for more contrast.</li>
      <li>The badge stays visible in forced colors and sits in the end corner in right-to-left text.</li>
    </List>
  ),
  withoutJavaScript: () => (
    <P>
      The server renders the image over the fallback, which names the avatar. A photo that loads covers it, and one that
      fails shows it. The box keeps its size either way.
    </P>
  ),
  replaces: [
    ['@base-ui/react', 'The mixins on your own native elements, with the status in CSS, in place of a Context.'],
  ],
})
