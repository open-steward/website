// Page errors the browser check (scripts/browser-check.mjs) lets pass. Every other one fails it.

/**
 * The notice browsers raise when a ResizeObserver callback changes layout and some observations
 * wait for the next frame. It depends on timing (WebKit raised it once on the Swagger page, and
 * not on the runs before and after), and nothing is lost: the observations are delivered then.
 */
const RESIZE_OBSERVER_LOOP = new Set([
  'ResizeObserver loop completed with undelivered notifications.',
  'ResizeObserver loop completed with undelivered notifications',
  'ResizeObserver loop limit exceeded', // Chromium before 102
])

/** Whether a page error's message is one of the harmless notices above, exactly. */
export const harmlessPageError = (message) => RESIZE_OBSERVER_LOOP.has(message)
