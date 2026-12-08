// The shell text the installation guide and the Create editor's Get Code both
// show and copy: a package's CLI as a package runner starts it, and a file
// written byte for byte through a quoted heredoc. It imports nothing, so the
// server and the browser format a command the same way, and each caller keeps
// its own runner, package, arguments and destinations.

/** A package's command as a runner starts it, such as `npx shadcn@latest list @remixcn`. */
export const runPackage = (run: string, pkg: string, ...args: string[]) => [run, pkg, ...args].join(' ')

/** The command that adds registry items with a CLI's `add`, such as `npx shadcn@latest add @remixcn/button`. */
export const addItems = (run: string, pkg: string, items: readonly string[]) => runPackage(run, pkg, 'add', ...items)

/**
 * A heredoc that writes `content` byte for byte, from the line after
 * `command`, which ends in `<<'EOF'`. The quotes keep the shell from
 * expanding anything in it, and the content ends in exactly one newline
 * before `EOF`, whether or not it ends in one.
 */
export const heredoc = (command: string, content: string) =>
  `${command}\n${content.endsWith('\n') ? content : `${content}\n`}EOF`

/** A shell command that writes `content` to `path` byte for byte, through a quoted heredoc. */
export const writeFileCommand = (path: string, content: string) => heredoc(`cat > ${path} <<'EOF'`, content)
