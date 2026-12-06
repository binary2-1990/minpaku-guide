import { describe, expect, it } from 'vitest'
import { emptySource, japaneseText, missingRequired, needsTranslation } from '../shared/guide'

describe('guide', () => {
  it('必須項目の未入力を返す', () => {
    const s = emptySource()
    expect(missingRequired(s)).toContain('騒音について')
    s.sections.noise = '22時以降は静かに'
    expect(missingRequired(s)).not.toContain('騒音について')
  })
  it('翻訳に関係ない変更（Wi-Fiなど）では再翻訳不要', () => {
    const a = { ...emptySource(), name: 'A', sections: { noise: 'x' } }
    const b = { ...a, wifiPassword: 'changed' }
    expect(needsTranslation(b, a)).toBe(false)
    expect(needsTranslation({ ...a, sections: { noise: 'y' } }, a)).toBe(true)
    expect(needsTranslation({ ...a, langs: [...a.langs, 'th'] }, a)).toBe(true)
  })
  it('日本語版は入力済みの項目だけ', () => {
    const t = japaneseText({ ...emptySource(), name: 'A', sections: { noise: 'x', other: ' ' } })
    expect(Object.keys(t.sections)).toEqual(['noise'])
  })
})
