import { describe, expect, it } from 'vitest'
import { harmlessPageError } from '../lib/page-errors.mjs'

describe('harmlessPageError', () => {
  it("accepts the browsers' ResizeObserver loop notice, which depends on timing and loses nothing", () => {
    // WebKit and Chromium today; Chromium before version 102.
    expect(harmlessPageError('ResizeObserver loop completed with undelivered notifications.')).toBe(true)
    expect(harmlessPageError('ResizeObserver loop completed with undelivered notifications')).toBe(true)
    expect(harmlessPageError('ResizeObserver loop limit exceeded')).toBe(true)
  })

  it('fails every other page error, including ones that only mention ResizeObserver', () => {
    expect(harmlessPageError("TypeError: undefined is not an object (evaluating 'a.b')")).toBe(false)
    expect(harmlessPageError('ReferenceError: ResizeObserver is not defined')).toBe(false)
    expect(harmlessPageError('Error: ResizeObserver loop completed with undelivered notifications. Then this broke')).toBe(false)
    expect(harmlessPageError('')).toBe(false)
  })
})
