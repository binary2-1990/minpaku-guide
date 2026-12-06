import { betaZodOutputFormat } from '@anthropic-ai/sdk/helpers/beta/zod'
import type { H3Event } from 'h3'
import { z } from 'zod'
import { GUIDE_LANG_CODES, LABELS_JA, SECTIONS, guideLangOf, type GuideLang, type GuideSource, type GuideText, type SectionKey } from '~~/shared/guide'

const LabelSchema = z.object(Object.fromEntries(Object.keys(LABELS_JA).map((k) => [k, z.string()])) as Record<keyof typeof LABELS_JA, z.ZodString>)

const Schema = z.object({
  translations: z.array(
    z.object({
      lang: z.enum(GUIDE_LANG_CODES),
      name: z.string().describe('物件名。固有名詞はローマ字・原語のままでよい'),
      labels: LabelSchema,
      sections: z.array(z.object({ key: z.string(), title: z.string(), body: z.string() })),
    }),
  ),
})

const SYSTEM = `あなたは日本の民泊・小規模宿泊施設の案内文を、海外からの宿泊者向けに翻訳する翻訳者です。
- 宿泊者が一読で理解できる、丁寧で明確な表現にする。禁止事項（騒音・喫煙・ゴミ出し）は誤解のない強さで書く
- 時刻・電話番号・住所・駅名・施設名などの固有の情報は変えない（駅名などは必要に応じて原語を併記）
- 原文にない情報を足さない。原文の改行は保つ
- labels は画面の見出し用の短い語にする`

export async function translateGuide(event: H3Event, src: GuideSource): Promise<Partial<Record<GuideLang, GuideText>>> {
  const filled = SECTIONS.filter((s) => src.sections[s.key]?.trim())
  if (import.meta.dev && !useRuntimeConfig(event).anthropicApiKey) return devSample(src)
  const payload = {
    name: src.name,
    labels: LABELS_JA,
    sections: filled.map((s) => ({ key: s.key, title: s.title, body: src.sections[s.key]!.trim() })),
  }
  const res = await callAi(() =>
    useAnthropic(event).beta.messages.parse({
      model: MODEL,
      max_tokens: 32000,
      system: [{ type: 'text', text: SYSTEM, cache_control: { type: 'ephemeral' } }],
      output_config: { format: betaZodOutputFormat(Schema), effort: 'low' },
      messages: [
        {
          role: 'user',
          content: `次の日本語の案内を ${src.langs.map((l) => `${l}（${guideLangOf(l)?.ja}）`).join('、')} に翻訳してください。sections の key はそのまま返してください。\n\n${JSON.stringify(payload)}`,
        },
      ],
      ...FALLBACK,
    }),
  )
  if (res.stop_reason === 'refusal' || !res.parsed_output) {
    throw createError({ statusCode: 422, message: 'この内容は翻訳できませんでした。文章を見直して再度お試しください。' })
  }
  const keys = new Set<string>(filled.map((s) => s.key))
  const out: Partial<Record<GuideLang, GuideText>> = {}
  for (const t of res.parsed_output.translations) {
    if (!src.langs.includes(t.lang)) continue
    out[t.lang] = {
      name: t.name,
      labels: t.labels,
      sections: Object.fromEntries(t.sections.filter((s) => keys.has(s.key)).map((s) => [s.key as SectionKey, { title: s.title, body: s.body }])),
    }
  }
  return out
}

function devSample(src: GuideSource) {
  const out: Partial<Record<GuideLang, GuideText>> = {}
  for (const lang of src.langs) {
    out[lang] = {
      name: src.name,
      labels: Object.fromEntries(Object.entries(LABELS_JA).map(([k, v]) => [k, `[${lang}] ${v}`])) as GuideText['labels'],
      sections: Object.fromEntries(
        SECTIONS.filter((s) => src.sections[s.key]?.trim()).map((s) => [s.key, { title: `[${lang}] ${s.title}`, body: `[${lang}（開発モード）] ${src.sections[s.key]}` }]),
      ),
    }
  }
  return out
}
