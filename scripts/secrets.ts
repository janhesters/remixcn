type Rule = {
  kind: string
  /** The rule as it reads one whole line. */
  pattern: RegExp
  /**
   * The same rule for a line that arrives in pieces: it matches only what no
   * later character can change, such as a trailing word boundary that needs the
   * next character, and stops at the shortest match, so a match never needs
   * more than the carry and the new piece.
   */
  stream: RegExp
  /**
   * The part of a line's text so far that a later piece could still complete a
   * match with, bounded whatever the line's length. A carry cut from a longer
   * line keeps one character more than a match needs, which only a leading word
   * boundary reads, so no match starts there. A rule without one keeps a carry
   * that a match may start at.
   */
  carry: (text: string, cut: boolean) => { text: string; cut: boolean }
}

/** The longest stream match, `github_pat_` and 60 characters, with the character before it and the one after. */
const boundedCarry = 80

function lastCharacters(text: string, cut: boolean) {
  return text.length > boundedCarry ? { text: text.slice(-boundedCarry), cut: true } : { text, cut }
}

/**
 * A private key's header can hold any number of words before `PRIVATE KEY`, so
 * its carry keeps `-----BEGIN ` and only the words that `PRIVATE KEY-----` can
 * still start at: those within its last 15 characters. A longer word in
 * progress can't start it, so a one-letter word stands in for it.
 */
const privateKeyHeader = /-----BEGIN (?:[A-Z]+ )*(?:PRIVATE KEY-{0,4}|[A-Z]*)$/

function privateKeyCarry(text: string) {
  let header = privateKeyHeader.exec(text)
  if (!header) return { text: text.slice(-10), cut: false }
  let words = text.slice(header.index + '-----BEGIN '.length)
  let start = words.length <= 15 ? 0 : words.indexOf(' ', words.length - 16) + 1
  return { text: `-----BEGIN ${start === 0 && words.length > 15 ? 'A' : words.slice(start)}`, cut: false }
}

/**
 * An npm auth setting can hold any run of whitespace around its `=`, so its
 * carry keeps the setting so far with each run as one space, which the rule
 * reads the same, or else what could still begin `:_authToken`.
 */
const authSetting = /:_auth(?:Token)?\s*(?:=\s*\$?)?$/

function authCarry(text: string) {
  let setting = authSetting.exec(text)
  return { text: setting ? setting[0].replace(/\s+/g, ' ') : text.slice(-10), cut: false }
}

const rules: Rule[] = [
  {
    kind: 'a private key',
    pattern: /-----BEGIN (?:[A-Z]+ )*PRIVATE KEY-----/,
    stream: /-----BEGIN (?:[A-Z]+ )*PRIVATE KEY-----/g,
    carry: privateKeyCarry,
  },
  {
    kind: 'a GitHub token',
    pattern: /\b(?:gh[pousr]_[A-Za-z0-9]{36,}|github_pat_[A-Za-z0-9_]{60,})/,
    stream: /\b(?:gh[pousr]_[A-Za-z0-9]{36}|github_pat_[A-Za-z0-9_]{60})/g,
    carry: lastCharacters,
  },
  {
    kind: 'an npm token',
    pattern: /\bnpm_[A-Za-z0-9]{36}\b/,
    stream: /\bnpm_[A-Za-z0-9]{36}(?=[^A-Za-z0-9_])/g,
    carry: lastCharacters,
  },
  {
    kind: 'an npm registry auth token',
    pattern: /:_auth(?:Token)?\s*=\s*(?!\$\{)\S+/,
    stream: /:_auth(?:Token)?\s*=\s*(?:[^\s$]|\$[^{])/g,
    carry: authCarry,
  },
  {
    kind: 'an AWS access key',
    pattern: /\b(?:AKIA|ASIA)[0-9A-Z]{16}\b/,
    stream: /\b(?:AKIA|ASIA)[0-9A-Z]{16}(?=[^A-Za-z0-9_])/g,
    carry: lastCharacters,
  },
  {
    kind: 'a Slack token',
    pattern: /\bxox[abeoprs]-[A-Za-z0-9-]{10,}/,
    stream: /\bxox[abeoprs]-[A-Za-z0-9-]{10}/g,
    carry: lastCharacters,
  },
  {
    kind: 'a Stripe live key',
    pattern: /\b[rs]k_live_[A-Za-z0-9]{20,}/,
    stream: /\b[rs]k_live_[A-Za-z0-9]{20}/g,
    carry: lastCharacters,
  },
  {
    kind: 'a Google API key',
    pattern: /\bAIza[0-9A-Za-z_-]{35}/,
    stream: /\bAIza[0-9A-Za-z_-]{35}/g,
    carry: lastCharacters,
  },
  {
    kind: 'an Anthropic API key',
    pattern: /\bsk-ant-[A-Za-z0-9_-]{20,}/,
    stream: /\bsk-ant-[A-Za-z0-9_-]{20}/g,
    carry: lastCharacters,
  },
]

/** A credential-shaped line: its rule's kind and its line number, never its value. */
export type SecretFinding = { kind: string; line: number }

/**
 * Finds credential-shaped text: the token formats of the services a
 * contributor or CI could leak. It names the kind and line, never the value.
 */
export function findSecrets(text: string): SecretFinding[] {
  return text
    .split('\n')
    .flatMap((content, index) =>
      rules.filter(({ pattern }) => pattern.test(content)).map(({ kind }) => ({ kind, line: index + 1 })),
    )
}

/** Whether a global rule matches the text from an index on, which a leading word boundary may read before. */
function matchesFrom(rule: RegExp, text: string, from: number): boolean {
  rule.lastIndex = from
  let found = rule.test(text)
  rule.lastIndex = 0
  return found
}

/**
 * Finds what `findSecrets` finds in text that arrives in pieces split
 * anywhere, such as a file read in chunks as Latin-1, whatever its lines'
 * length. It holds no more than a few characters per rule between pieces, and
 * each kind once per line, so neither a long line nor repeated matches grow
 * what it keeps. Each finding comes back from the piece that completes it.
 */
export function createSecretScanner() {
  let line = 1
  let found = new Set<string>()
  let carries = rules.map(() => ({ text: '', cut: false }))
  let wholeLines = rules.map(({ pattern }) => new RegExp(pattern.source, 'g'))

  let report = (kind: string, findings: SecretFinding[]) => {
    if (found.has(kind)) return
    found.add(kind)
    findings.push({ kind, line })
  }

  let continueLine = (piece: string, findings: SecretFinding[]) => {
    rules.forEach((rule, index) => {
      let carry = carries[index]!
      let text = carry.text + piece
      if (matchesFrom(rule.stream, text, carry.cut ? 1 : 0)) report(rule.kind, findings)
      carries[index] = rule.carry(text, carry.cut)
    })
  }

  let nextLine = () => {
    line += 1
    found = new Set()
  }

  let endLine = (findings: SecretFinding[]) => {
    rules.forEach((rule, index) => {
      let carry = carries[index]!
      if (matchesFrom(wholeLines[index]!, carry.text, carry.cut ? 1 : 0)) report(rule.kind, findings)
      carries[index] = { text: '', cut: false }
    })
    nextLine()
  }

  let wholeLine = (content: string, findings: SecretFinding[]) => {
    for (let rule of rules) if (rule.pattern.test(content)) report(rule.kind, findings)
    nextLine()
  }

  return {
    write(text: string): SecretFinding[] {
      let findings: SecretFinding[] = []
      let pieces = text.split('\n')
      continueLine(pieces[0]!, findings)
      if (pieces.length === 1) return findings
      endLine(findings)
      for (let piece of pieces.slice(1, -1)) wholeLine(piece, findings)
      continueLine(pieces.at(-1)!, findings)
      return findings
    },
    end(): SecretFinding[] {
      let findings: SecretFinding[] = []
      endLine(findings)
      return findings
    },
    /** How many characters it keeps between pieces. */
    held(): number {
      return carries.reduce((sum, carry) => sum + carry.text.length, 0)
    },
  }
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
