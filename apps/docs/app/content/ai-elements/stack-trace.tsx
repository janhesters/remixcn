import * as examples from '../../../../../registry/examples/stack-trace.tsx'
import { componentPage } from '../../component-page.tsx'
import { A, Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'stack-trace',
  keywords: ['error', 'stack', 'frames', 'exception', 'debug', 'tool call', 'ai'],
  usage: `// npx shadcn@latest add @remixcn/stack-trace installs it in your components directory.
import { StackTrace } from '#remixcn/components/stack-trace.tsx'
import { trace } from '#remixcn/ui/trace.tsx'

<div mix={trace()}>
  <StackTrace stack={part.errorText} frameHref={(frame) => \`vscode://file/\${root}/\${frame.file}:\${frame.line}\`} />
</div>`,
  usageNotes: () => (
    <>
      <P>
        An error's stack as a row that opens its frames: your code's frames as links, and the framework's in a row of
        their own. <Code>parseStack()</Code> reads V8's frames and Firefox's and Safari's.
      </P>
      <P>
        For a tool call that can fail while someone reads it, keep its <A to="docs/ai-elements/tool/">Tool</A> row and
        put <Code>{'<StackTraceDetail stack={…} />'}</Code> in its detail in place of the error's block. A stack shows
        your server's file paths, so send it only in development.
      </P>
    </>
  ),
  examples: {
    module: examples,
    alignStart: true,
    only: ['StackTraceDemo', 'StackTraceFrames'],
    titles: { StackTraceDemo: 'Demo', StackTraceFrames: 'Frames' },
  },
  keyboard: [
    ['Tab', 'Reaches the row, each frame link, the framework row and its Code Block.'],
    ['Enter, Space', 'Open or close the row or the framework frames. Enter follows a frame link.'],
  ],
  accessibility: () => (
    <List>
      <li>
        The row is a native button with <Code>aria-expanded</Code>, named by its title. Each frame link is a native
        link.
      </li>
      <li>The error keeps the destructive color and says “Failed” in words, so it doesn't rest on color.</li>
    </List>
  ),
  withoutJavaScript: () => (
    <P>The row renders on the server and opens once the browser runs it inside your client entry.</P>
  ),
  edgeCases: () => (
    <List>
      <li>
        Firefox and Safari leave the error's type and message out of <Code>error.stack</Code>. Pass them as{' '}
        <Code>error</Code>, or the title says only “Failed”.
      </li>
      <li>
        A <Code>frameHref</Code> that gives a <Code>javascript:</Code>, <Code>data:</Code> or <Code>vbscript:</Code> URL
        renders no link, as <Code>isSafeFrameHref</Code> decides. A line in no known form, such as “... 4 more”, stays a
        frame of text.
      </li>
    </List>
  ),
  replaces: [
    ['ai', 'The error text your tool part or server sends.'],
    ['@ai-sdk/react', 'Your client entry, which passes the stack.'],
    ['lucide-react', 'The icons RemixCN draws itself in `registry/lib/icons.tsx`.'],
  ],
  related: ['tool', 'trace', 'code-block'],
})
