import { needsTranslation, type GuideSource } from '~~/shared/guide'

export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const row = await ownProperty(event, user.id)
  const source = row.source as GuideSource
  return {
    id: row.id,
    slug: row.slug,
    source,
    translatedAt: row.translatedAt,
    translatedLangs: Object.keys((row.translations ?? {}) as object),
    needsTranslation: needsTranslation(source, row.translatedSource as GuideSource | null),
  }
})
