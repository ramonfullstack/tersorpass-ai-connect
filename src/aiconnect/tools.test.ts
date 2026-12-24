import { describe, expect, it } from 'vitest'
import { portfolioTools, runPortfolioTool, TOOL_DEFINITIONS } from './tools.ts'

describe('portfolioTools', () => {
  it('lists the four showcase tools with object schemas', async () => {
    const tools = await portfolioTools.listTools()
    expect(tools.map((tool) => tool.name)).toEqual([
      'search_projects',
      'get_skill_matrix',
      'get_case_study',
      'evaluate_role_fit',
    ])
    for (const tool of TOOL_DEFINITIONS) {
      expect(tool.inputSchema.type).toBe('object')
    }
  })

  it('returns JSON from search_projects', async () => {
    const raw = await portfolioTools.callTool('search_projects', { query: 'FlexCube' })
    expect(typeof raw).toBe('string')
    const parsed = JSON.parse(String(raw)) as { count: number; projects: Array<{ id: string }> }
    expect(parsed.count).toBeGreaterThan(0)
    expect(parsed.projects[0]?.id).toBe('oracle-flexcube-integration')
  })

  it('returns the AI skill matrix', async () => {
    const parsed = JSON.parse(await runPortfolioTool('get_skill_matrix', { category: 'ai' })) as {
      categories: Array<{ id: string; skills: string[] }>
    }
    expect(parsed.categories).toHaveLength(1)
    expect(parsed.categories[0]?.skills).toEqual(['LLMs', 'RAG', 'MCP', 'AI agents'])
  })

  it('returns a case study and a structured miss', async () => {
    const hit = JSON.parse(await runPortfolioTool('get_case_study', { id: 'almina-data-pipeline' })) as {
      name: string
    }
    expect(hit.name).toBe('ALMINA Data Pipeline')

    const miss = JSON.parse(await runPortfolioTool('get_case_study', { id: 'missing' })) as {
      error: string
    }
    expect(miss.error).toMatch(/No case study/)
  })

  it('evaluates role fit through the tool interface', async () => {
    const parsed = JSON.parse(
      await runPortfolioTool('evaluate_role_fit', {
        requiredTechnologies: ['C#', '.NET', 'Kafka'],
        roleTitle: 'Senior Backend Engineer',
      }),
    ) as { verdict: string; matchedCount: number }
    expect(parsed.matchedCount).toBe(3)
    expect(parsed.verdict).toBe('strong')
  })

  it('throws on an unknown tool', async () => {
    await expect(runPortfolioTool('drop_tables', {})).rejects.toThrow(/Unknown tool/)
  })
})
