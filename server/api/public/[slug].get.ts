import { eq } from 'drizzle-orm'
import { japaneseText, type GuideSource, type GuideText } from '~~/shared/guide'

/** 宿泊者向けの公開データ（ログイン不要） */
export default defineEventHandler(async (event) => {
  const row = await useDb(event).query.properties.findFirst({ where: eq(schema.properties.slug, getRouterParam(event, 'slug')!) })
  if (!row) throw createError({ statusCode: 404, message: 'Not found' })
  const src = row.source as GuideSource
  setHeader(event, 'X-Robots-Tag', 'noindex')
  setHeader(event, 'Cache-Control', 'public, max-age=60')
  return {
    facts: { address: src.address, checkin: src.checkin, checkout: src.checkout, wifiSsid: src.wifiSsid, wifiPassword: src.wifiPassword, hostPhone: src.hostPhone },
    texts: { ja: japaneseText(src), ...((row.translations ?? {}) as Record<string, GuideText>) } as Record<string, GuideText>,
  }
})
