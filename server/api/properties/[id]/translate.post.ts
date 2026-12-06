import { eq } from 'drizzle-orm'
import { missingRequired, type GuideSource } from '~~/shared/guide'

/** 保存済みの原稿を翻訳する（1回分を消費） */
export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const row = await ownProperty(event, user.id)
  const source = row.source as GuideSource
  const missing = missingRequired(source)
  if (missing.length) throw createError({ statusCode: 400, message: `必須の項目が未入力です：${missing.join('、')}` })
  await consumeUsage(event, user)
  const translations = await translateGuide(event, source)
  await useDb(event)
    .update(schema.properties)
    .set({ translations, translatedSource: source, translatedAt: new Date() })
    .where(eq(schema.properties.id, row.id))
  return { ok: true, langs: Object.keys(translations) }
})
