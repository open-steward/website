import { describe, expect, it } from 'vitest'
import { filterLinkProblem, STATUSES } from '../lib/catalogue-links.mjs'

const data = { counts: { accounting: 3, crm: 2 } }

describe('filterLinkProblem', () => {
  it('passes a filter link to a vertical or status the catalogue has', () => {
    expect(filterLinkProblem('vertical=crm', data)).toBeNull()
    expect(filterLinkProblem('status=verified', data)).toBeNull()
    expect(filterLinkProblem('status=unsupported', data)).toBeNull()
  })

  it('names what is wrong with a filter link to a vertical or status the catalogue lacks', () => {
    expect(filterLinkProblem('vertical=nope', data)).toMatch(/no vertical "nope"/)
    expect(filterLinkProblem('vertical=toString', data)).toMatch(/no vertical "toString"/)
    expect(filterLinkProblem('status=verifed', data)).toMatch(/no status "verifed"/)
    expect(filterLinkProblem('status=', data)).toMatch(/no status ""/)
  })

  it('leaves any other fragment to the element-id check', () => {
    expect(filterLinkProblem('verification', data)).toBeUndefined()
    expect(filterLinkProblem('x&status=verified', data)).toBeUndefined()
    expect(filterLinkProblem('all-platforms', data)).toBeUndefined()
  })

  it('knows the statuses the catalogue filters by', () => {
    expect(STATUSES).toEqual(['verified', 'unsupported'])
  })
})
