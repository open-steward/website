// The Platforms catalogue's filter links. /platforms/#vertical=<slug> and /platforms/#status=<key>
// open the catalogue on a filter that its script (the product's packages/platforms-ui) applies:
// they name no element, so check-built-html.mjs asks this instead of looking for an id.

/** The catalogue's status filters: its script's STATUSES keys (apps/docs/test/platforms.test.mjs keeps them in step). */
export const STATUSES = ['verified', 'unsupported']

/**
 * What is wrong with a fragment on the Platforms page that is a filter link: null when nothing,
 * a message when it names a vertical or status the catalogue lacks, undefined when it is no
 * filter link (an element id, checked as usual).
 *
 * @param {string} fragment  the decoded fragment, without its '#'
 * @param {{ counts?: Record<string, number> }} data  the catalogue's platforms.json
 */
export function filterLinkProblem(fragment, data) {
  const link = /^(vertical|status)=(.*)$/.exec(fragment)
  if (!link) return undefined
  const [, kind, value] = link
  if (kind === 'vertical') return Object.hasOwn(data.counts ?? {}, value) ? null : `no vertical "${value}" in the catalogue`
  return STATUSES.includes(value) ? null : `no status "${value}" in the catalogue (${STATUSES.join(', ')})`
}
