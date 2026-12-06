import {
  ERR_ENCRYPTED,
  ERR_SPLIT_ZIP_FILE,
  ERR_UNSUPPORTED_COMPRESSION,
  ERR_UNSUPPORTED_ENCRYPTION,
  Uint8ArrayReader,
  ZipReader,
} from '@zip.js/zip.js'
import type { FileEntry } from '@zip.js/zip.js'

import { findSecrets, isSecretFile, showName } from './secrets.ts'

const mebibyte = 1024 * 1024

/**
 * What one trace may hold before the check gives up on it. A Playwright trace
 * of a failed test, with its screenshots and snapshots, takes a few megabytes;
 * reading these limits' worth takes a few seconds, well within the three
 * minutes a CI job leaves to scan and upload its diagnostics.
 */
export const traceLimits = {
  archiveBytes: 64 * mebibyte,
  entries: 10_000,
  contentBytes: 256 * mebibyte,
}

export type TraceLimits = typeof traceLimits

/** A credential-shaped record or a forbidden file inside a trace, named by its entry, never by its value. */
export type TraceFinding = { entry: string; kind: string; line?: number }

/**
 * What the check found in a trace, and why it couldn't check the rest, if it
 * couldn't: then the trace stays out of the upload, while its findings still
 * block it.
 */
export type TraceScan = { findings: TraceFinding[]; unchecked?: string }

const unsupported = new Set([
  ERR_ENCRYPTED,
  ERR_SPLIT_ZIP_FILE,
  ERR_UNSUPPORTED_COMPRESSION,
  ERR_UNSUPPORTED_ENCRYPTION,
])

/** A short reason for a reader error, which never repeats the error's own text. */
function reasonFor(error: unknown, signal: AbortSignal | undefined): string {
  if (signal?.aborted) return 'the scan ran out of time'
  let message = error instanceof Error ? error.message : ''
  if (unsupported.has(message)) return "it uses a ZIP feature the check can't read"
  return "it is damaged or isn't a ZIP archive"
}

class OverLimit extends Error {}

/**
 * Reads one entry's content through zip.js, with its CRC-32 checked, and stops
 * once it passes the bytes the trace has left.
 */
async function readEntry(entry: FileEntry, budget: number, signal: AbortSignal | undefined): Promise<Buffer> {
  let chunks: Uint8Array[] = []
  let size = 0
  let over = false
  let writable = new WritableStream<Uint8Array>({
    write(chunk) {
      size += chunk.length
      if (size > budget) {
        over = true
        throw new OverLimit()
      }
      chunks.push(chunk)
    },
  })
  try {
    await entry.getData(writable, { checkCrc32: true, checkOverlappingEntry: true, strictness: 'strict', signal })
  } catch (error) {
    if (over) throw new OverLimit()
    throw error
  }
  if (over) throw new OverLimit()
  return Buffer.concat(chunks)
}

/**
 * Checks every entry of a Playwright trace with the rules for plain files: its
 * name with `isSecretFile` and its content with `findSecrets`, whatever the
 * entry's name, so resources count as much as the action and network records.
 * It reads the archive from memory, never extracting it to disk, checks each
 * entry's CRC-32 and that no two entries share bytes, and stops at the first
 * entry it can't check or a limit it passes, keeping what it found before.
 */
export async function scanTrace(
  bytes: Uint8Array,
  { limits = traceLimits, signal }: { limits?: TraceLimits; signal?: AbortSignal } = {},
): Promise<TraceScan> {
  let findings: TraceFinding[] = []
  if (bytes.length > limits.archiveBytes) {
    return { findings, unchecked: `it is larger than ${limits.archiveBytes / mebibyte} MiB` }
  }

  let reader = new ZipReader(new Uint8ArrayReader(bytes), {
    useWebWorkers: false,
    strictness: 'strict',
    checkCrc32: true,
    checkOverlappingEntry: true,
    signal,
  })
  let entries = 0
  let budget = limits.contentBytes
  try {
    for await (let entry of reader.getEntriesGenerator()) {
      signal?.throwIfAborted()
      entries += 1
      if (entries > limits.entries) return { findings, unchecked: `it holds more than ${limits.entries} entries` }

      let raw = Buffer.from(entry.rawFilename)
      let name = showName(raw, `entry ${entries}`, entry.filename)
      // The filename rules read both names a reader may show: the bytes the archive
      // stores, in Latin-1 so they see every byte, and the name zip.js decodes, which
      // a Unicode path field may replace.
      if (isSecretFile(raw.toString('latin1')) || isSecretFile(entry.filename)) {
        findings.push({ entry: name, kind: 'an environment, key or certificate file' })
      }
      if (entry.encrypted) return { findings, unchecked: "it uses a ZIP feature the check can't read" }

      // An entry marked as a folder is read too: its mark comes from metadata, and
      // reading checks its local header and CRC-32 and finds any bytes it holds.
      let content = await readEntry(entry as FileEntry, budget, signal)
      budget -= content.length
      // Every entry is read, binary or not, as a plain file is.
      for (let { kind, line } of findSecrets(content.toString('latin1'))) findings.push({ entry: name, kind, line })
    }
  } catch (error) {
    if (error instanceof OverLimit) {
      return { findings, unchecked: `it unpacks to more than ${limits.contentBytes / mebibyte} MiB` }
    }
    return { findings, unchecked: reasonFor(error, signal) }
  } finally {
    await reader.close().catch(() => {})
  }
  return { findings }
}
