import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { describe, expect, it } from 'vitest'

// CI's WebKit check runs in Playwright's own image (.github/workflows/site.yml), which carries
// that release's WebKit build and the system libraries it needs. A playwright update that leaves
// the image behind would make the check download a newer WebKit onto older libraries, so the
// image moves with the package: Dependabot updates package.json, not the workflow's image.
const workflow = readFileSync(new URL('../../.github/workflows/site.yml', import.meta.url), 'utf8')
const playwright = createRequire(import.meta.url)('playwright/package.json').version

describe("the WebKit check's image", () => {
  it('is the Playwright image for the installed playwright, pinned by digest', () => {
    const images = [...workflow.matchAll(/mcr\.microsoft\.com\/playwright:v([\d.]+)-noble@sha256:[0-9a-f]{64}\b/g)]
    expect(images.map(([, version]) => version)).toEqual([playwright])
  })
})
