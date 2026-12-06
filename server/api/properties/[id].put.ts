import { eq } from 'drizzle-orm'

export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const row = await ownProperty(event, user.id)
  const source = await readValidatedBody(event, SourceSchema.parse)
  await useDb(event).update(schema.properties).set({ source, updatedAt: new Date() }).where(eq(schema.properties.id, row.id))
  return { ok: true }
})
