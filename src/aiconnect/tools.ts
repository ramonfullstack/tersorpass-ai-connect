import type { ToolDefinition, ToolSource } from '@tensorpass/aiconnect'
import { EXPERIENCE, PROFILE, SKILL_CATEGORIES } from '../data/profile.ts'
import { asString } from '../lib/normalize.ts'
import { getCaseStudy, listProjectIndex, searchProjects } from '../lib/projects.ts'
import { evaluateRoleFit } from '../lib/roleFit.ts'
import { listSkillCategories } from '../lib/skills.ts'

export const TOOL_DEFINITIONS: ToolDefinition[] = [
  {
    name: 'search_projects',
    title: 'Search projects',
    description:
      'Search Ramon Santos project case studies by free-text query and optional stack filter. Use this before recommending a project.',
    annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
    inputSchema: {
      type: 'object',
      properties: {
        query: {
          type: 'string',
          description: 'Words from a project name, problem, tag, or summary. Example: data pipeline',
        },
        stack: {
          type: 'string',
          description: 'Optional technology filter, such as Python, Kafka, or FlexCube.',
        },
        featuredOnly: {
          type: 'boolean',
          description: 'When true, return only featured projects.',
        },
      },
    },
  },
  {
    name: 'get_skill_matrix',
    title: 'Get skill matrix',
    description:
      'Return Ramon Santos published skill matrix, optionally filtered by category such as backend, data, cloud, or ai.',
    annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
    inputSchema: {
      type: 'object',
      properties: {
        category: {
          type: 'string',
          description: 'Optional category id or label: backend, frontend, data, cloud, ai, practices.',
        },
      },
    },
  },
  {
    name: 'get_case_study',
    title: 'Get case study',
    description:
      'Return one Ramon Santos case study by id or name, including problem, approach, stack, and disclosure limits.',
    annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'Project id or name. Example: almina-data-pipeline or Oracle FlexCube Integration',
        },
      },
      required: ['id'],
    },
  },
  {
    name: 'evaluate_role_fit',
    title: 'Evaluate role fit',
    description:
      'Compare a role against Ramon Santos published stack. Pass required technologies and optional role details. Returns a structured match summary.',
    annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
    inputSchema: {
      type: 'object',
      properties: {
        requiredTechnologies: {
          type: 'array',
          items: { type: 'string' },
          description: 'Technologies or capabilities the role requires.',
        },
        roleTitle: {
          type: 'string',
          description: 'Optional role title, such as Senior Backend Engineer.',
        },
        seniority: {
          type: 'string',
          description: 'Optional seniority, such as Senior, Staff, or Lead.',
        },
        notes: {
          type: 'string',
          description: 'Optional extra role context.',
        },
      },
      required: ['requiredTechnologies'],
    },
  },
]

export const SAMPLE_TOOL_ARGS: Record<string, Record<string, unknown>> = {
  search_projects: { query: 'data pipeline', stack: 'Python' },
  get_skill_matrix: { category: 'ai' },
  get_case_study: { id: 'oracle-flexcube-integration' },
  evaluate_role_fit: {
    requiredTechnologies: ['C#', 'Kafka', 'PostgreSQL', 'Kubernetes'],
    roleTitle: 'Senior Backend Engineer',
    seniority: 'Senior',
  },
}

function json(value: unknown): string {
  return JSON.stringify(value, null, 2)
}

export async function runPortfolioTool(
  name: string,
  args: Record<string, unknown>,
): Promise<string> {
  switch (name) {
    case 'search_projects': {
      const featuredOnly = args.featuredOnly === true
      const projects = searchProjects({
        query: asString(args.query),
        stack: asString(args.stack),
        featuredOnly,
      })
      return json({
        count: projects.length,
        projects: projects.map((project) => ({
          id: project.id,
          name: project.name,
          summary: project.summary,
          stack: project.stack,
          featured: project.featured,
          kind: project.kind,
        })),
      })
    }
    case 'get_skill_matrix': {
      const category = asString(args.category)
      const categories = listSkillCategories(category)
      if (category && categories.length === 0) {
        return json({
          error: `Unknown category "${category}".`,
          categories: SKILL_CATEGORIES.map((item) => item.id),
        })
      }
      return json({
        candidate: PROFILE.name,
        headline: PROFILE.headline,
        categories: categories.map((item) => ({
          id: item.id,
          label: item.label,
          summary: item.summary,
          skills: item.skills.map((skill) => skill.name),
        })),
      })
    }
    case 'get_case_study': {
      const id = asString(args.id) ?? asString(args.name) ?? ''
      const project = getCaseStudy(id)
      if (!project) {
        return json({
          error: `No case study matched "${id}".`,
          available: listProjectIndex(),
        })
      }
      return json(project)
    }
    case 'evaluate_role_fit': {
      return json(evaluateRoleFit(args))
    }
    default:
      throw new Error(`Unknown tool ${name}`)
  }
}

export const portfolioTools: ToolSource = {
  async listTools() {
    return TOOL_DEFINITIONS
  },
  async callTool(name, args) {
    return runPortfolioTool(name, args)
  },
}

export const SYSTEM_PROMPT = `You are Ask Ramon, the portfolio assistant for ${PROFILE.name}, ${PROFILE.headline}.
Answer only from the in-page tools: search_projects, get_skill_matrix, get_case_study, and evaluate_role_fit.
Call a tool before stating project, skill, or role-fit facts. If a tool does not return a fact, say it is not in the published profile.
Do not invent employers, dates, metrics, or private repository details. Repeat disclosure limits from case studies.
Keep answers concise and useful for recruiters and engineering managers.
Profile links: GitHub ${PROFILE.links.github}; LinkedIn ${PROFILE.links.linkedin}; Portfolio ${PROFILE.links.portfolio}.
Recent published roles include ${EXPERIENCE.map((item) => `${item.role} at ${item.company}`).join('; ')}.`
