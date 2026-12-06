import { desc, eq } from 'drizzle-orm'
import type { GuideSource } from '~~/shared/guide'

export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const rows = await useDb(event).select().from(schema.properties).where(eq(schema.properties.userId, user.id)).orderBy(desc(schema.properties.createdAt))
  return rows.map((r) => ({ id: r.id, slug: r.slug, name: (r.source as GuideSource).name, translatedAt: r.translatedAt, updatedAt: r.updatedAt }))
})
