import { describe, expect, it } from 'vitest'
import { isSiteKey, resolveSiteKey, siteKeySource } from './siteKey.ts'

describe('site key helpers', () => {
  it('accepts public tpk_ keys', () => {
    expect(isSiteKey('tpk_3f9a8c1e7b2d4a6f')).toBe(true)
    expect(isSiteKey('sk-secret')).toBe(false)
    expect(isSiteKey('tpk_')).toBe(false)
  })

  it('prefers a stored override over the env value', () => {
    expect(resolveSiteKey('tpk_override', 'tpk_env')).toBe('tpk_override')
    expect(resolveSiteKey('', 'tpk_env')).toBe('tpk_env')
    expect(siteKeySource('tpk_override', 'tpk_env')).toBe('localStorage')
    expect(siteKeySource('', 'tpk_env')).toBe('env')
    expect(siteKeySource('', '')).toBe('none')
  })
})
