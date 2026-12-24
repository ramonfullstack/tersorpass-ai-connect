import { PROJECTS } from '../data/profile.ts'
import type { Project } from '../data/types.ts'
import { includesNormalized, normalizeToken } from './normalize.ts'
import { resolveSkill } from './skills.ts'

export interface ProjectSearchInput {
  query?: string
  stack?: string
  featuredOnly?: boolean
}

function projectHaystack(project: Project): string {
  return [
    project.id,
    project.name,
    project.summary,
    project.problem,
    ...project.approach,
    ...project.stack,
    ...project.tags,
  ].join(' ')
}

export function searchProjects(input: ProjectSearchInput = {}): Project[] {
  const query = input.query?.trim() ?? ''
  const stack = input.stack?.trim() ?? ''
  const resolvedStack = stack ? resolveSkill(stack)?.skill.name ?? stack : ''

  return PROJECTS.filter((project) => {
    if (input.featuredOnly && !project.featured) {
      return false
    }
    if (query && !includesNormalized(projectHaystack(project), query) && !includesNormalized(project.name, query)) {
      const tokens = normalizeToken(query).split(' ').filter(Boolean)
      const haystack = normalizeToken(projectHaystack(project))
      if (!tokens.every((token) => haystack.includes(token))) {
        return false
      }
    }
    if (resolvedStack) {
      const stackHaystack = [...project.stack, ...project.tags, project.summary].join(' ')
      const skill = resolveSkill(resolvedStack)
      const aliases = skill ? [skill.skill.name, ...skill.skill.aliases] : [resolvedStack]
      const matched = aliases.some((alias) => includesNormalized(stackHaystack, alias))
      if (!matched) {
        return false
      }
    }
    return true
  })
}

export function getCaseStudy(idOrName: string): Project | undefined {
  const needle = normalizeToken(idOrName)
  if (!needle) {
    return undefined
  }
  return PROJECTS.find((project) => {
    return (
      normalizeToken(project.id) === needle ||
      normalizeToken(project.name) === needle ||
      normalizeToken(project.name).includes(needle) ||
      normalizeToken(project.id).includes(needle)
    )
  })
}

export function listProjectIndex(): Array<Pick<Project, 'id' | 'name' | 'summary' | 'stack' | 'featured'>> {
  return PROJECTS.map(({ id, name, summary, stack, featured }) => ({
    id,
    name,
    summary,
    stack,
    featured,
  }))
}
