import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

// The home page's install box is written by hand; the docs' "Quick start (Docker)" comes from
// the product README at the pinned commit. These tests fail when a product sync changes how
// to start OpenSteward and the home page still says the old way.
const root = new URL('../../../', import.meta.url)
const home = readFileSync(new URL('apps/site/src/pages/index.astro', root), 'utf8')
const readme = readFileSync(new URL('.product/README.md', root), 'utf8')

const decode = (text) => text.replaceAll('&gt;', '>').replaceAll('&lt;', '<').replaceAll('&amp;', '&')
const commands = (text) =>
  text
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith('#'))

const box = home.match(/aria-label="Install"[\s\S]*?<pre><code>([\s\S]*?)<\/code><\/pre>/)
const quickStart = readme.match(/^## Quick start \(Docker\)\n+```bash\n([\s\S]*?)\n```/m)
const homeLines = commands(decode(box?.[1] ?? ''))
const readmeLines = commands(quickStart?.[1] ?? '')
const compose = (lines) => lines.filter((line) => line.startsWith('docker compose'))

describe('home page install box', () => {
  it('finds the install box and the product quick start', () => {
    expect(homeLines.length).toBeGreaterThan(0)
    expect(readmeLines.length).toBeGreaterThan(0)
  })

  it('runs the same docker compose commands as the product quick start', () => {
    expect(compose(homeLines)).toEqual(compose(readmeLines))
  })

  it('uses only commands the product quick start uses', () => {
    for (const line of homeLines) expect(readmeLines).toContain(line)
  })
})
