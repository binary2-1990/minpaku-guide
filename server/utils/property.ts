import { and, eq } from 'drizzle-orm'
import type { H3Event } from 'h3'

export async function ownProperty(event: H3Event, userId: string) {
  const row = await useDb(event).query.properties.findFirst({
    where: and(eq(schema.properties.id, getRouterParam(event, 'id')!), eq(schema.properties.userId, userId)),
  })
  if (!row) throw createError({ statusCode: 404, message: '見つかりません' })
  return row
}
