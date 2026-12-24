export type SkillCategoryId =
  | 'backend'
  | 'frontend'
  | 'data'
  | 'cloud'
  | 'ai'
  | 'practices'

export interface Skill {
  name: string
  aliases: string[]
  evidence: string[]
}

export interface SkillCategory {
  id: SkillCategoryId
  label: string
  summary: string
  skills: Skill[]
}

export interface Project {
  id: string
  name: string
  kind: 'professional' | 'personal' | 'open-source'
  featured: boolean
  summary: string
  problem: string
  approach: string[]
  outcomes: string[]
  stack: string[]
  tags: string[]
  links: { label: string; href: string }[]
  disclosure: string
}

export interface Experience {
  id: string
  company: string
  role: string
  period: string
  location: string
  highlights: string[]
  stack: string[]
}

export interface Profile {
  name: string
  headline: string
  location: string
  languages: string[]
  availability: string
  summary: string
  email: string
  links: {
    github: string
    linkedin: string
    portfolio: string
  }
}
