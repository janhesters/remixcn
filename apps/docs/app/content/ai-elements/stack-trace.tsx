import * as examples from '../../../../../registry/examples/stack-trace.tsx'
import { componentPage } from '../../component-page.tsx'
import { A, Code, List, P } from '../../ui.tsx'

/** A complete client entry, which test/cli.test.ts compiles and renders in a clean app. */
export const usage = `// npx shadcn@latest add @remixcn/stack-trace installs it in your components directory.
import { clientEntry } from 'remix/component'
import type { Handle } from 'remix/component'

import { stackTrace, StackTraceDetail, StackTraceIcon, stackTraceTitle } from '#remixcn/components/stack-trace.tsx'
import { collapsible } from '#remixcn/ui/collapsible.tsx'
import { trace } from '#remixcn/ui/trace.tsx'

interface FailedCallProps {
  /** The stack as text, such as part.errorText. */
  stack: string
  /** The project's folder, for links that open your editor. */
  root: string
}

export const FailedCall = clientEntry(import.meta.url, function FailedCall(handle: Handle<FailedCallProps>) {
  return () => {
    let { stack, root } = handle.props

    return (
      <collapsible.Context>
        <div mix={trace()}>
          <button mix={[stackTrace.trigger(), collapsible.trigger()]}>
            <span mix={trace.line({ status: 'error' })}>
              <span mix={trace.icon()}>
                <StackTraceIcon />
              </span>
              <span mix={trace.title()}>{stackTraceTitle(stack)}</span>
            </span>
          </button>
          <div mix={[stackTrace.content(), collapsible.panel()]}>
            <StackTraceDetail
              stack={stack}
              frameHref={(frame) => \`vscode://file/\${root}/\${frame.file}:\${frame.line}\`}
            />
          </div>
        </div>
      </collapsible.Context>
    )
  }
})`

export const page = componentPage({
  name: 'stack-trace',
  keywords: ['error', 'stack', 'frames', 'exception', 'debug', 'tool call', 'mixin', 'ai'],
  usage,
  usageNotes: () => (
    <>
      <P>
        An error's stack as a row that opens its frames. You render the elements: <Code>stackTrace.trigger()</Code> goes
        on the row's button and <Code>stackTrace.content()</Code> on its detail, beside{' '}
        <A to="docs/components/collapsible/">Collapsible</A>'s mixins, which open and close it.{' '}
        <Code>stackTraceTitle()</Code> says the error in words.
      </P>
      <P>
        <Code>StackTraceDetail</Code> draws what the stack holds: the error, your code's frames, as links with{' '}
        <Code>frameHref</Code>, and the framework's in a row of their own. <Code>parseStack()</Code> reads V8's frames
        and Firefox's and Safari's, for a list of your own, such as an <Code>{'<ol mix={collapsible.panel()}>'}</Code>.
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
      <li>
        The row has the destructive color, and <Code>stackTraceTitle()</Code> says “Failed” in words, so it doesn't rest
        on color.
      </li>
    </List>
  ),
  withoutJavaScript: () => (
    <P>
      The row renders on the server and opens once the browser runs it inside your client entry. The closed frames stay
      in the page, hidden.
    </P>
  ),
  edgeCases: () => (
    <List>
      <li>
        Firefox and Safari leave the error's type and message out of <Code>error.stack</Code>. Pass them as{' '}
        <Code>error</Code> to <Code>stackTraceTitle()</Code> and <Code>StackTraceDetail</Code>, or the title says only
        “Failed”.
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
  related: ['tool', 'trace', 'collapsible', 'code-block'],
})
