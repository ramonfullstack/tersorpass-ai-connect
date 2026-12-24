import { describe, expect, it } from 'vitest'
import { getCaseStudy, searchProjects } from './projects.ts'

describe('searchProjects', () => {
  it('finds the ALMINA pipeline from a data query', () => {
    const results = searchProjects({ query: 'data pipeline' })
    expect(results.some((project) => project.id === 'almina-data-pipeline')).toBe(true)
  })

  it('filters by stack aliases', () => {
    const results = searchProjects({ stack: 'golang' })
    expect(results.map((project) => project.id)).toContain('go-resilient-gateway')
  })

  it('can return only featured projects', () => {
    const results = searchProjects({ featuredOnly: true })
    expect(results.every((project) => project.featured)).toBe(true)
    expect(results.length).toBeGreaterThan(0)
  })
})

describe('getCaseStudy', () => {
  it('resolves a case study by id or name', () => {
    expect(getCaseStudy('almina-data-pipeline')?.name).toBe('ALMINA Data Pipeline')
    expect(getCaseStudy('Oracle FlexCube Integration')?.id).toBe('oracle-flexcube-integration')
  })

  it('returns undefined for an unknown project', () => {
    expect(getCaseStudy('not-a-real-project')).toBeUndefined()
  })
})
