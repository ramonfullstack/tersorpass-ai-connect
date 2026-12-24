import { describe, expect, it } from 'vitest'
import { evaluateRoleFit } from './roleFit.ts'

describe('evaluateRoleFit', () => {
  it('scores a strong backend match with aliases', () => {
    const result = evaluateRoleFit({
      requiredTechnologies: ['csharp', 'apache kafka', 'postgres', 'k8s'],
      roleTitle: 'Backend Engineer',
      seniority: 'Senior',
    })

    expect(result.verdict).toBe('strong')
    expect(result.matchedCount).toBe(4)
    expect(result.gaps).toEqual([])
    expect(result.matches.map((item) => item.canonical)).toEqual([
      'C#',
      'Kafka',
      'PostgreSQL',
      'Kubernetes',
    ])
    expect(result.summary).toContain('Senior Backend Engineer')
    expect(result.summary).not.toContain('Senior Senior')
  })

  it('does not repeat seniority when the role title already includes it', () => {
    const result = evaluateRoleFit({
      requiredTechnologies: ['C#', 'Kafka', 'PostgreSQL', 'Kubernetes'],
      roleTitle: 'Senior Backend Engineer',
      seniority: 'Senior',
    })
    expect(result.summary).toContain('Senior Backend Engineer')
    expect(result.summary).not.toContain('Senior Senior')
  })

  it('returns a partial match when some skills are missing', () => {
    const result = evaluateRoleFit({
      requiredTechnologies: ['C#', 'Rust', 'PostgreSQL'],
    })

    expect(result.verdict).toBe('partial')
    expect(result.gaps).toEqual(['rust'])
    expect(result.matchedCount).toBe(2)
  })

  it('returns insufficient-input when no technologies are provided', () => {
    const result = evaluateRoleFit({ roleTitle: 'Staff Engineer' })
    expect(result.verdict).toBe('insufficient-input')
    expect(result.requiredCount).toBe(0)
  })

  it('accepts a comma-separated technologies string', () => {
    const result = evaluateRoleFit({
      technologies: 'Python, FastAPI, RAG',
    })
    expect(result.matchedCount).toBe(3)
    expect(result.verdict).toBe('strong')
  })
})
