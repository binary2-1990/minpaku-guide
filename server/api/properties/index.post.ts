import { count, eq } from 'drizzle-orm'
import { z } from 'zod'
import { emptySource } from '~~/shared/guide'
import { SITE } from '~~/shared/site'

export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const { name } = await readValidatedBody(event, z.object({ name: z.string().trim().min(1, '物件名を入力してください').max(100) }).parse)
  const db = useDb(event)
  const [{ n }] = await db.select({ n: count() }).from(schema.properties).where(eq(schema.properties.userId, user.id))
  const max = isPaid(user) ? SITE.properties.paid : SITE.properties.free
  if (n >= max) {
    throw createError({ statusCode: 402, message: isPaid(user) ? `登録できる物件は${max}件までです。` : `無料プランで登録できる物件は${max}件です。有料プランで${SITE.properties.paid}件まで登録できます。` })
  }
  const now = new Date()
  const id = newId()
  await db.insert(schema.properties).values({
    id,
    userId: user.id,
    slug: randomToken(9).toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 10) || newId().slice(0, 10),
    createdAt: now,
    updatedAt: now,
    source: { ...emptySource(), name },
    translations: {},
  })
  return { id }
})
