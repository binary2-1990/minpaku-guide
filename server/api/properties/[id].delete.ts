import { eq } from 'drizzle-orm'

export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const row = await ownProperty(event, user.id)
  await useDb(event).delete(schema.properties).where(eq(schema.properties.id, row.id))
  return { ok: true }
})
