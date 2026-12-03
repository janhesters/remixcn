import * as examples from '../../../../../registry/examples/avatar-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'avatar',
  keywords: ['profile', 'image', 'picture', 'initials', 'fallback', 'user', 'group'],
  usage: `import { Avatar, AvatarFallback, AvatarImage } from '#remixcn/ui/avatar.tsx'

<Avatar>
  <AvatarImage src="/avatars/ada.png" alt="Ada Lovelace" />
  <AvatarFallback>AL</AvatarFallback>
</Avatar>`,
  usageNotes: () => (
    <P>
      The fallback shows while the image loads and when it fails. <Code>srcset</Code>, <Code>sizes</Code>,{' '}
      <Code>loading</Code> and <Code>referrerpolicy</Code> reach the image.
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
        Until the image loads, it's hidden and the fallback names the avatar. A loaded image is named by its{' '}
        <Code>alt</Code> text, and the fallback leaves.
      </li>
      <li>Fallback and count text are 4.5:1 or more in both themes.</li>
      <li>The badge stays visible in forced colors and sits in the end corner in right-to-left text.</li>
    </List>
  ),
  withoutJavaScript: () => (
    <P>
      The server renders the fallback. Without a script, the fallback names the avatar and the box keeps its size; the
      browser shows the loaded image once the avatar runs inside your client entry.
    </P>
  ),
})
