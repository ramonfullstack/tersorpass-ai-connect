import { EXPERIENCE, PROFILE, PROJECTS } from '../data/profile.ts'
import { asString, asStringArray, normalizeToken, uniqueNormalized } from './normalize.ts'
import { resolveSkill } from './skills.ts'

export interface RoleFitInput {
  requiredTechnologies?: unknown
  technologies?: unknown
  roleTitle?: unknown
  seniority?: unknown
  notes?: unknown
}

export interface SkillMatch {
  requested: string
  canonical: string | null
  matched: boolean
  category: string | null
  evidence: string[]
}

export interface RoleFitResult {
  candidate: string
  roleTitle: string | null
  seniority: string | null
  notes: string | null
  requiredCount: number
  matchedCount: number
  matchRatio: number
  verdict: 'strong' | 'partial' | 'weak' | 'insufficient-input'
  matches: SkillMatch[]
  gaps: string[]
  relatedExperience: string[]
  relatedProjects: string[]
  summary: string
}

function formatRoleLabel(seniority: string | null, roleTitle: string | null): string {
  if (roleTitle && seniority) {
    const title = normalizeToken(roleTitle)
    const level = normalizeToken(seniority)
    if (title === level || title.startsWith(`${level} `)) {
      return roleTitle
    }
    return `${seniority} ${roleTitle}`
  }
  return roleTitle || seniority || 'the requested role'
}

function evidenceLabels(ids: string[]): string[] {
  const labels: string[] = []
  for (const id of ids) {
    const role = EXPERIENCE.find((item) => item.id === id)
    if (role) {
      labels.push(`${role.role} at ${role.company}`)
      continue
    }
    const project = PROJECTS.find((item) => item.id === id)
    if (project) {
      labels.push(project.name)
    }
  }
  return labels
}

export function evaluateRoleFit(input: RoleFitInput): RoleFitResult {
  const required = uniqueNormalized([
    ...asStringArray(input.requiredTechnologies),
    ...asStringArray(input.technologies),
  ])
  const roleTitle = asString(input.roleTitle)?.trim() || null
  const seniority = asString(input.seniority)?.trim() || null
  const notes = asString(input.notes)?.trim() || null

  if (required.length === 0) {
    return {
      candidate: PROFILE.name,
      roleTitle,
      seniority,
      notes,
      requiredCount: 0,
      matchedCount: 0,
      matchRatio: 0,
      verdict: 'insufficient-input',
      matches: [],
      gaps: [],
      relatedExperience: [],
      relatedProjects: [],
      summary:
        'Provide requiredTechnologies as a list of technologies or role requirements so the match can be scored.',
    }
  }

  const matches: SkillMatch[] = required.map((requested) => {
    const resolved = resolveSkill(requested)
    if (!resolved) {
      return {
        requested,
        canonical: null,
        matched: false,
        category: null,
        evidence: [],
      }
    }
    return {
      requested,
      canonical: resolved.skill.name,
      matched: true,
      category: resolved.category.label,
      evidence: evidenceLabels(resolved.skill.evidence),
    }
  })

  const matchedCount = matches.filter((item) => item.matched).length
  const matchRatio = matchedCount / required.length
  const gaps = matches.filter((item) => !item.matched).map((item) => item.requested)
  const relatedExperience = [
    ...new Set(matches.flatMap((item) => item.evidence.filter((label) => label.includes(' at ')))),
  ]
  const relatedProjects = [
    ...new Set(matches.flatMap((item) => item.evidence.filter((label) => !label.includes(' at ')))),
  ]

  let verdict: RoleFitResult['verdict'] = 'weak'
  if (matchRatio >= 0.75) {
    verdict = 'strong'
  } else if (matchRatio >= 0.4) {
    verdict = 'partial'
  }

  const roleLabel = formatRoleLabel(seniority, roleTitle)
  const summary =
    verdict === 'strong'
      ? `${PROFILE.name} is a strong match for ${roleLabel}: ${matchedCount} of ${required.length} required technologies are in the published stack.`
      : verdict === 'partial'
        ? `${PROFILE.name} is a partial match for ${roleLabel}: ${matchedCount} of ${required.length} required technologies are in the published stack.`
        : `${PROFILE.name} is a weak match for ${roleLabel}: ${matchedCount} of ${required.length} required technologies are in the published stack.`

  return {
    candidate: PROFILE.name,
    roleTitle,
    seniority,
    notes,
    requiredCount: required.length,
    matchedCount,
    matchRatio: Number(matchRatio.toFixed(2)),
    verdict,
    matches,
    gaps,
    relatedExperience,
    relatedProjects,
    summary,
  }
}
