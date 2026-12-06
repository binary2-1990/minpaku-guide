import { sqliteTable, text, integer, index } from 'drizzle-orm/sqlite-core'

export const users = sqliteTable('users', {
  id: text('id').primaryKey(),
  email: text('email').notNull().unique(),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull(),
  stripeCustomerId: text('stripe_customer_id').unique(),
  subscriptionId: text('subscription_id'),
  subscriptionStatus: text('subscription_status'),
  /** 利用回数カウント（YYYY-MM 単位でリセット） */
  usageMonth: text('usage_month'),
  usageCount: integer('usage_count').notNull().default(0),
})

/** メールのログインリンク。トークンはSHA-256で保存し、15分・1回限り */
export const loginTokens = sqliteTable(
  'login_tokens',
  {
    tokenHash: text('token_hash').primaryKey(),
    email: text('email').notNull(),
    expiresAt: integer('expires_at', { mode: 'timestamp' }).notNull(),
  },
  (t) => [index('login_tokens_email').on(t.email)],
)

export type User = typeof users.$inferSelect

/** チェック履歴（90日で自動削除） */
export const checks = sqliteTable(
  'checks',
  {
    id: text('id').primaryKey(),
    userId: text('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
    createdAt: integer('created_at', { mode: 'timestamp' }).notNull(),
    kind: text('kind').notNull(),
    input: text('input').notNull(),
    result: text('result', { mode: 'json' }).notNull(),
  },
  (t) => [index('checks_user').on(t.userId, t.createdAt)],
)

/** 物件ごとの案内ページ */
export const properties = sqliteTable(
  'properties',
  {
    id: text('id').primaryKey(),
    userId: text('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
    /** 公開URL用（推測されにくいランダム文字列） */
    slug: text('slug').notNull().unique(),
    createdAt: integer('created_at', { mode: 'timestamp' }).notNull(),
    updatedAt: integer('updated_at', { mode: 'timestamp' }).notNull(),
    /** 日本語の原稿（GuideSource） */
    source: text('source', { mode: 'json' }).notNull(),
    /** 翻訳済みの内容（言語コード → GuideText） */
    translations: text('translations', { mode: 'json' }).notNull().default('{}'),
    /** 最後に翻訳したときの原稿（変更の有無の判定用） */
    translatedSource: text('translated_source', { mode: 'json' }),
    translatedAt: integer('translated_at', { mode: 'timestamp' }),
  },
  (t) => [index('properties_user').on(t.userId)],
)
