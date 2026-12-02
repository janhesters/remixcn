import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { parseArchiveName, parseIndex, verifyArchives } from './apt-archives.ts'

const libicu = 'a'.repeat(64)
const fonts = 'b'.repeat(64)

// What `apt-cache show libicu74=74.2-1ubuntu3.2 fonts-unifont=1:15.1.01-1build1` prints, shortened.
const index = parseIndex(`Package: libicu74
Architecture: amd64
Version: 74.2-1ubuntu3.2
Filename: pool/main/i/icu/libicu74_74.2-1ubuntu3.2_amd64.deb
Size: 10900000
SHA256: ${libicu.toUpperCase()}

Package: libicu74
Architecture: i386
Version: 74.2-1ubuntu3.2
SHA256: ${'c'.repeat(64)}

Package: fonts-unifont
Architecture: all
Version: 1:15.1.01-1build1
SHA256: ${fonts}
`)

describe('the cached Ubuntu packages', () => {
  it("reads APT's own file name, with the epoch's colon written as %3a", () => {
    assert.deepEqual(parseArchiveName('fonts-unifont_1%3a15.1.01-1build1_all.deb'), {
      name: 'fonts-unifont',
      version: '1:15.1.01-1build1',
      architecture: 'all',
    })
    for (let file of [
      '../libicu74_74.2_amd64.deb',
      'libicu74_74.2.deb',
      'libicu74_74.2_amd64.deb.1',
      'a b_1_all.deb',
    ]) {
      assert.equal(parseArchiveName(file), undefined, file)
    }
  })

  it("hands APT only the packages whose SHA-256 Ubuntu's index lists for their name, version and architecture", () => {
    let { verified, refused } = verifyArchives(
      [
        { file: 'libicu74_74.2-1ubuntu3.2_amd64.deb', sha256: libicu },
        { file: 'fonts-unifont_1%3a15.1.01-1build1_all.deb', sha256: fonts },
        { file: 'libicu74_74.2-1ubuntu3.2_i386.deb', sha256: libicu },
        { file: 'libicu74_74.2-1ubuntu3.3_amd64.deb', sha256: libicu },
        { file: 'fonts-unifont_15.1.01-1build1_all.deb', sha256: fonts },
        { file: 'payload.deb', sha256: libicu },
      ],
      index,
    )

    assert.deepEqual(verified, ['libicu74_74.2-1ubuntu3.2_amd64.deb', 'fonts-unifont_1%3a15.1.01-1build1_all.deb'])
    assert.deepEqual(refused, [
      { file: 'libicu74_74.2-1ubuntu3.2_i386.deb', reason: "doesn't match Ubuntu's index" },
      { file: 'libicu74_74.2-1ubuntu3.3_amd64.deb', reason: "isn't in Ubuntu's index" },
      { file: 'fonts-unifont_15.1.01-1build1_all.deb', reason: "isn't in Ubuntu's index" },
      { file: 'payload.deb', reason: "isn't named as APT names a package" },
    ])
  })
})
