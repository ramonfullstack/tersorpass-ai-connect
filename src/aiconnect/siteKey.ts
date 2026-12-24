export const SITE_KEY_STORAGE_KEY = 'ask-ramon.tensorpassSiteKey'

export function isSiteKey(value: string): boolean {
  return /^tpk_[A-Za-z0-9]+$/.test(value.trim())
}

export function readEnvSiteKey(): string {
  const value = import.meta.env.VITE_TENSORPASS_SITE_KEY
  return typeof value === 'string' ? value.trim() : ''
}

export function readStoredSiteKey(): string {
  try {
    return localStorage.getItem(SITE_KEY_STORAGE_KEY)?.trim() ?? ''
  } catch {
    return ''
  }
}

export function persistSiteKey(value: string): void {
  const trimmed = value.trim()
  try {
    if (!trimmed) {
      localStorage.removeItem(SITE_KEY_STORAGE_KEY)
      return
    }
    localStorage.setItem(SITE_KEY_STORAGE_KEY, trimmed)
  } catch {
    // Private mode can block storage; the in-memory key still works for this visit.
  }
}

export function resolveSiteKey(stored = readStoredSiteKey(), env = readEnvSiteKey()): string {
  return stored || env
}

export type SiteKeySource = 'localStorage' | 'env' | 'none'

export function siteKeySource(stored = readStoredSiteKey(), env = readEnvSiteKey()): SiteKeySource {
  if (stored) {
    return 'localStorage'
  }
  if (env) {
    return 'env'
  }
  return 'none'
}
