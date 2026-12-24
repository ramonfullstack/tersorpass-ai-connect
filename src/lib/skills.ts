import { SKILL_CATEGORIES } from '../data/profile.ts'
import type { Skill, SkillCategory, SkillCategoryId } from '../data/types.ts'
import { normalizeToken } from './normalize.ts'

export interface ResolvedSkill {
  skill: Skill
  category: SkillCategory
}

const SKILL_INDEX: ResolvedSkill[] = SKILL_CATEGORIES.flatMap((category) =>
  category.skills.map((skill) => ({ skill, category })),
)

export function listSkillCategories(category?: string): SkillCategory[] {
  if (!category) {
    return SKILL_CATEGORIES
  }
  const needle = normalizeToken(category)
  const exact = SKILL_CATEGORIES.filter((item) => {
    return item.id === needle || normalizeToken(item.label) === needle
  })
  if (exact.length > 0) {
    return exact
  }
  return SKILL_CATEGORIES.filter((item) => {
    return item.id.includes(needle) || normalizeToken(item.label).includes(needle)
  })
}

export function resolveSkill(query: string): ResolvedSkill | undefined {
  const needle = normalizeToken(query)
  if (!needle) {
    return undefined
  }

  const exact = SKILL_INDEX.find(({ skill }) => {
    if (normalizeToken(skill.name) === needle) {
      return true
    }
    return skill.aliases.some((alias) => normalizeToken(alias) === needle)
  })
  if (exact) {
    return exact
  }

  return SKILL_INDEX.find(({ skill }) => {
    const names = [skill.name, ...skill.aliases].map(normalizeToken)
    return names.some((name) => name.includes(needle) || needle.includes(name))
  })
}

export function isSkillCategoryId(value: string): value is SkillCategoryId {
  return SKILL_CATEGORIES.some((category) => category.id === value)
}
