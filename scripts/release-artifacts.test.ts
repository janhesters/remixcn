import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import {
  checkPackageCredentials,
  checkPackedFiles,
  checkReleaseUrls,
  checkReleaseVersion,
  checkSiteFiles,
  countByType,
  readCanonicalUrl,
  readSitemapUrls,
  releasePackageJson,
  requiredSiteFiles,
} from './release-artifacts.ts'
import type { ReleaseUrls } from './release-artifacts.ts'
import { checksumList, sha256 } from './site-checksums.ts'

describe('releasePackageJson', () => {
  it('drops private, the build script and development dependencies, and keeps the rest', () => {
    let pkg = {
      name: 'remixcn',
      version: '0.1.0',
      private: true,
      bin: { remixcn: './dist/bin.js' },
      scripts: { build: 'tsc' },
      devDependencies: { typescript: '7.0.2' },
      dependencies: {},
    }

    assert.deepEqual(releasePackageJson(pkg), {
      name: 'remixcn',
      version: '0.1.0',
      bin: { remixcn: './dist/bin.js' },
      dependencies: {},
    })
    assert.equal(pkg.private, true)
  })
})

describe('checkReleaseVersion', () => {
  it('accepts a release or prerelease version', () => {
    assert.deepEqual(checkReleaseVersion('0.1.0'), [])
    assert.deepEqual(checkReleaseVersion('1.0.0-rc.1'), [])
  })

  it('refuses the placeholder and versions npm would refuse', () => {
    assert.deepEqual(checkReleaseVersion('0.0.0'), [
      'version 0.0.0 is the unreleased placeholder: set the version to release',
    ])
    assert.deepEqual(checkReleaseVersion('v0.1'), ['version "v0.1" isn\'t a semver version, such as 0.1.0'])
  })
})

describe('checkPackedFiles', () => {
  let modules = ['bin.ts', 'cli.ts', 'mcp/tools.ts']
  let files = [
    'LICENSE',
    'README.md',
    'THIRD_PARTY_NOTICES.md',
    'components.schema.json',
    'dist/bin.js',
    'dist/cli.js',
    'dist/mcp/tools.js',
    'package.json',
  ]

  it('accepts the metadata, notices, schema and one compiled module per source module', () => {
    assert.deepEqual(checkPackedFiles(files, modules), [])
  })

  it('reports a missing notice or module, and a test, source map or stray file', () => {
    let packed = [
      ...files.filter((file) => file !== 'THIRD_PARTY_NOTICES.md' && file !== 'dist/cli.js'),
      'dist/cli.test.js',
      'dist/bin.js.map',
      '.npmrc',
    ]

    assert.deepEqual(checkPackedFiles(packed, modules), [
      'the tarball misses THIRD_PARTY_NOTICES.md',
      'the tarball misses dist/cli.js',
      "the tarball holds dist/cli.test.js, which it shouldn't ship",
      "the tarball holds dist/bin.js.map, which it shouldn't ship",
      "the tarball holds .npmrc, which it shouldn't ship",
    ])
  })
})

describe('checkSiteFiles', () => {
  it('accepts a build with the files every release needs', () => {
    assert.deepEqual(checkSiteFiles([...requiredSiteFiles, 'assets/app.js', 'docs/index.html']), [])
  })

  it('reports missing files, and tests, TypeScript, maps, hidden files and keys', () => {
    let files = [
      ...requiredSiteFiles.filter((file) => file !== 'r/registry.json'),
      'assets/app.test.js',
      'assets/chrome.tsx',
      'assets/app.js.map',
      '.env',
      'assets/.cache/data.json',
      'server.pem',
    ]

    assert.deepEqual(checkSiteFiles(files), [
      'the site misses r/registry.json',
      'the site holds a test, assets/app.test.js',
      'the site holds TypeScript, assets/chrome.tsx',
      'the site holds a source map, assets/app.js.map',
      'the site holds an environment, key or certificate file, .env',
      'the site holds a hidden file, assets/.cache/data.json',
      'the site holds an environment, key or certificate file, server.pem',
    ])
  })
})

describe('checkReleaseUrls', () => {
  let homepage = 'https://remixcn.com/'
  let urls: ReleaseUrls = {
    homepage,
    packageHomepage: homepage,
    registryHomepage: homepage,
    catalogHomepage: homepage,
    defaultRegistryUrl: `${homepage}r/{name}.json`,
    schemaUrl: `${homepage}schema/components.json`,
    schemaId: `${homepage}schema/components.json`,
    sitemapUrls: [homepage, `${homepage}docs/components/button/`],
    canonicalUrls: [homepage],
  }

  it('accepts addresses that all start at the homepage', () => {
    assert.deepEqual(checkReleaseUrls(urls), [])
  })

  it('reports every address on another origin or path', () => {
    let old = 'https://janhesters.github.io/remixcn/'
    assert.deepEqual(
      checkReleaseUrls({
        ...urls,
        registryHomepage: old,
        defaultRegistryUrl: `${old}r/{name}.json`,
        schemaId: `${old}schema/components.json`,
        canonicalUrls: [`${old}docs/`],
      }),
      [
        `registry.json homepage is ${old}, not ${homepage}`,
        `the executable's default registry is ${old}r/{name}.json, not ${homepage}r/{name}.json`,
        `the schema's $id is ${old}schema/components.json, not ${homepage}schema/components.json`,
        `${old}docs/ isn't under ${homepage}`,
      ],
    )
  })

  it('reports a site without sitemap pages or canonical links', () => {
    assert.deepEqual(checkReleaseUrls({ ...urls, sitemapUrls: [], canonicalUrls: [] }), [
      'the sitemap lists no page',
      'the site has no canonical link',
    ])
  })
})

describe('the site readers', () => {
  it('read sitemap locations and a canonical link', () => {
    assert.deepEqual(
      readSitemapUrls(
        '<urlset><url><loc>https://remixcn.com/</loc></url><url><loc>https://remixcn.com/docs/</loc></url>',
      ),
      ['https://remixcn.com/', 'https://remixcn.com/docs/'],
    )
    assert.equal(
      readCanonicalUrl('<head><link rel="canonical" href="https://remixcn.com/docs/"></head>'),
      'https://remixcn.com/docs/',
    )
    assert.equal(readCanonicalUrl('<meta name="robots" content="noindex">'), undefined)
  })

  it('count items by type in a stable order', () => {
    assert.deepEqual(countByType([{ type: 'registry:ui' }, { type: 'registry:lib' }, { type: 'registry:ui' }]), {
      'registry:lib': 1,
      'registry:ui': 2,
    })
  })
})

describe('site checksums', () => {
  it("lists every file in byte order in sha256sum's format", () => {
    let site = mkdtempSync(join(tmpdir(), 'remixcn-checksums-'))
    try {
      mkdirSync(join(site, 'r'))
      mkdirSync(join(site, 'docs'))
      writeFileSync(join(site, 'r/registry.json'), '{}')
      writeFileSync(join(site, 'docs/index.html'), 'docs')
      writeFileSync(join(site, 'Z.txt'), 'z')
      writeFileSync(join(site, '.nojekyll'), '')

      let list = checksumList(site)
      assert.equal(
        list,
        [
          `${sha256('')}  .nojekyll\n`,
          `${sha256('z')}  Z.txt\n`,
          `${sha256('docs')}  docs/index.html\n`,
          `${sha256('{}')}  r/registry.json\n`,
        ].join(''),
      )
    } finally {
      rmSync(site, { recursive: true, force: true })
    }
  })
})

describe('checkPackageCredentials', () => {
  let marker = `ghp_${'a1B2'.repeat(9)}`

  function stagePackage(bin: string) {
    let staging = mkdtempSync(join(tmpdir(), 'remixcn-release-package-'))
    mkdirSync(join(staging, 'dist'))
    writeFileSync(join(staging, 'package.json'), '{ "name": "remixcn", "version": "0.1.0" }\n')
    writeFileSync(join(staging, 'dist/bin.js'), bin)
    return staging
  }

  it('passes a staged package without credentials', () => {
    let staging = stagePackage("console.log('remixcn')\n")
    try {
      assert.deepEqual(checkPackageCredentials(staging), [])
    } finally {
      rmSync(staging, { recursive: true, force: true })
    }
  })

  it("names a credential in a staged file, which the packed tarball's compressed bytes would hide", () => {
    let staging = stagePackage(`let token = '${marker}'\n`)
    try {
      let problems = checkPackageCredentials(staging)
      assert.equal(problems.length, 1, problems.join('\n'))
      assert.match(problems[0]!, /dist\/bin\.js:1: looks like a GitHub token$/)
      assert.ok(!problems[0]!.includes(marker), problems[0])
    } finally {
      rmSync(staging, { recursive: true, force: true })
    }
  })
})
