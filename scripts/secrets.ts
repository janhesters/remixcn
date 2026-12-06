const secretPatterns: Array<[string, RegExp]> = [
  ['a private key', /-----BEGIN (?:[A-Z]+ )*PRIVATE KEY-----/],
  ['a GitHub token', /\b(?:gh[pousr]_[A-Za-z0-9]{36,}|github_pat_[A-Za-z0-9_]{60,})/],
  ['an npm token', /\bnpm_[A-Za-z0-9]{36}\b/],
  ['an npm registry auth token', /:_auth(?:Token)?\s*=\s*(?!\$\{)\S+/],
  ['an AWS access key', /\b(?:AKIA|ASIA)[0-9A-Z]{16}\b/],
  ['a Slack token', /\bxox[abeoprs]-[A-Za-z0-9-]{10,}/],
  ['a Stripe live key', /\b[rs]k_live_[A-Za-z0-9]{20,}/],
  ['a Google API key', /\bAIza[0-9A-Za-z_-]{35}/],
  ['an Anthropic API key', /\bsk-ant-[A-Za-z0-9_-]{20,}/],
]

/**
 * Finds credential-shaped text: the token formats of the services a
 * contributor or CI could leak. It names the kind and line, never the value.
 */
export function findSecrets(text: string): Array<{ kind: string; line: number }> {
  return text
    .split('\n')
    .flatMap((content, index) =>
      secretPatterns.filter(([, pattern]) => pattern.test(content)).map(([kind]) => ({ kind, line: index + 1 })),
    )
}

/** Environment files, private keys and certificates don't belong in a public repository. */
export function isSecretFile(file: string): boolean {
  let name = file.slice(file.lastIndexOf('/') + 1)
  if (name === '.env.example') return false
  return /^\.env(\..+)?$/.test(name) || /^id_(rsa|dsa|ecdsa|ed25519)$/.test(name) || /\.(pem|p12|pfx)$/.test(name)
}

/** Splits git's NUL-terminated `-z` output into each path's exact bytes. */
export function splitGitPaths(output: Buffer): Buffer[] {
  let paths: Buffer[] = []
  let start = 0
  for (let end = output.indexOf(0); end !== -1; start = end + 1, end = output.indexOf(0, start)) {
    if (end > start) paths.push(output.subarray(start, end))
  }
  if (start < output.length) paths.push(output.subarray(start))
  return paths
}

const utf8Sequence =
  /[\xc2-\xdf][\x80-\xbf]|\xe0[\xa0-\xbf][\x80-\xbf]|[\xe1-\xec\xee\xef][\x80-\xbf]{2}|\xed[\x80-\x9f][\x80-\xbf]|\xf0[\x90-\xbf][\x80-\xbf]{2}|[\xf1-\xf3][\x80-\xbf]{3}|\xf4[\x80-\x8f][\x80-\xbf]{2}|[^]/g

/**
 * Shows a path's bytes on one line of a log, so a reader can tell which file
 * it is, and two paths never read the same: UTF-8 text stays as it is, a
 * backslash reads `\\`, a control or format character `\u{85}` or
 * `\u{202e}`, and a byte that isn't part of UTF-8 text `\x85`.
 */
export function showPath(bytes: Buffer): string {
  return bytes.toString('latin1').replace(utf8Sequence, (sequence) => {
    if (sequence.length === 1 && sequence.charCodeAt(0) > 0x7f) return `\\x${sequence.charCodeAt(0).toString(16)}`
    let text = Buffer.from(sequence, 'latin1').toString('utf8')
    if (text === '\\') return '\\\\'
    if (/[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/u.test(text)) return `\\u{${text.codePointAt(0)!.toString(16)}}`
    return text
  })
}

/**
 * Shows a name a check reports, such as a file's path or a ZIP entry's name,
 * as `showPath` does. A name that itself looks like a credential, in its bytes
 * or in another form a reader shows, such as a ZIP entry's Unicode name,
 * shows as the fallback with its kind instead, so the log never repeats it.
 */
export function showName(bytes: Buffer, fallback: string, ...forms: string[]): string {
  let found = [bytes.toString('latin1'), ...forms].flatMap((text) => findSecrets(text))
  return found.length > 0 ? `${fallback}, whose name looks like ${found[0]!.kind}` : showPath(bytes)
}

/** The UTF-8 text that names exactly these bytes, a leading byte order mark too, or undefined when none does. */
export function exactUtf8(bytes: Buffer): string | undefined {
  let text = bytes.toString('utf8')
  return Buffer.from(text, 'utf8').equals(bytes) ? text : undefined
}
