/** 案内ページの項目と言語 */
export const GUIDE_LANGS = [
  { code: 'en', ja: '英語', native: 'English' },
  { code: 'zh-Hans', ja: '中国語（簡体字）', native: '简体中文' },
  { code: 'zh-Hant', ja: '中国語（繁体字）', native: '繁體中文' },
  { code: 'ko', ja: '韓国語', native: '한국어' },
  { code: 'th', ja: 'タイ語', native: 'ภาษาไทย' },
  { code: 'vi', ja: 'ベトナム語', native: 'Tiếng Việt' },
  { code: 'id', ja: 'インドネシア語', native: 'Bahasa Indonesia' },
  { code: 'fr', ja: 'フランス語', native: 'Français' },
  { code: 'es', ja: 'スペイン語', native: 'Español' },
  { code: 'de', ja: 'ドイツ語', native: 'Deutsch' },
] as const
export type GuideLang = (typeof GUIDE_LANGS)[number]['code']
export const GUIDE_LANG_CODES = GUIDE_LANGS.map((l) => l.code) as [GuideLang, ...GuideLang[]]
export const guideLangOf = (code: string) => GUIDE_LANGS.find((l) => l.code === code)

/**
 * 住宅宿泊事業法 第7条（設備の使用方法・交通手段・災害時の通報連絡先の外国語案内）と
 * 第9条（騒音・ゴミ・火災防止など周辺の生活環境への配慮の説明）でカバーが求められる内容を中心にした項目
 */
export const SECTIONS = [
  { key: 'noise', title: '騒音について', required: true, hint: '静かにする時間帯、ベランダ・廊下・共用部での会話、パーティー禁止など', example: '22時から8時までは、室内でも大きな声や音楽は控えてください。ベランダや廊下での会話はご遠慮ください。パーティーは禁止です。' },
  { key: 'garbage', title: 'ゴミの出し方', required: true, hint: '分別の方法、捨てる場所、持ち帰りのお願いなど', example: 'ゴミは「燃えるゴミ」「プラスチック」「缶・びん・ペットボトル」に分けて、キッチンの袋に入れてください。建物のゴミ置き場には出さないでください。チェックアウト時に室内に置いたままで構いません。' },
  { key: 'fire', title: '火の元・禁煙', required: true, hint: '禁煙（ベランダ含む）、コンロの使い方、消火器の場所', example: '室内・ベランダともに全面禁煙です。消火器は玄関の靴箱の横にあります。外出時はコンロとエアコンを切ってください。' },
  { key: 'equipment', title: '設備の使い方', required: true, hint: 'エアコン、お湯、洗濯機、鍵の閉め方など', example: 'エアコンのリモコンはテレビの横にあります。お湯は給湯パネルの電源を入れてから使ってください。' },
  { key: 'access', title: '交通・行き方', required: true, hint: '最寄り駅からの道順、空港からの行き方、タクシーで見せる住所', example: 'JR〇〇駅の東口から徒歩7分です。タクシーの場合は、運転手にこのページの住所を見せてください。' },
  { key: 'emergency', title: '緊急時', required: true, hint: '火事・急病・地震のときの行動、避難場所、近くの病院', example: '火事や急病のときは119、事件のときは110に電話してください。地震のときは、揺れがおさまるまで机の下に入ってください。避難場所は〇〇小学校です。' },
  { key: 'checkout', title: 'チェックアウトの方法', required: false, hint: '鍵の返し方、タオルの置き場所など', example: '鍵は玄関の郵便受けに入れてください。使ったタオルは浴室にまとめてください。' },
  { key: 'other', title: 'その他のお願い', required: false, hint: '近所への配慮、追加料金、忘れ物の扱いなど', example: '' },
] as const
export type SectionKey = (typeof SECTIONS)[number]['key']

/** 画面の見出しなど、翻訳する固定の語 */
export const LABELS_JA = {
  checkin: 'チェックイン',
  checkout: 'チェックアウト',
  wifi: 'Wi-Fi',
  password: 'パスワード',
  host: '困ったときの連絡先',
  address: '住所',
  fire: '火事・救急',
  police: '警察',
  translatedNote: 'この案内は日本語の原文を機械翻訳したものです。',
}
export type LabelKey = keyof typeof LABELS_JA

export interface GuideSource {
  name: string
  address: string
  checkin: string
  checkout: string
  wifiSsid: string
  wifiPassword: string
  hostPhone: string
  sections: Partial<Record<SectionKey, string>>
  langs: GuideLang[]
}

export interface GuideText {
  name: string
  labels: Record<LabelKey, string>
  sections: Partial<Record<SectionKey, { title: string; body: string }>>
}

export const emptySource = (): GuideSource => ({
  name: '',
  address: '',
  checkin: '15:00',
  checkout: '10:00',
  wifiSsid: '',
  wifiPassword: '',
  hostPhone: '',
  sections: {},
  langs: ['en', 'zh-Hans', 'zh-Hant', 'ko'],
})

/** 日本語版（原文）を GuideText の形にする */
export function japaneseText(src: GuideSource): GuideText {
  const sections: GuideText['sections'] = {}
  for (const s of SECTIONS) {
    const body = src.sections[s.key]?.trim()
    if (body) sections[s.key] = { title: s.title, body }
  }
  return { name: src.name, labels: { ...LABELS_JA, translatedNote: '' }, sections }
}

/** 翻訳に関係する部分だけを比べて、原稿が変わったかどうか */
export function needsTranslation(src: GuideSource, translated: GuideSource | null | undefined) {
  if (!translated) return true
  const pick = (g: GuideSource) => JSON.stringify([g.name, SECTIONS.map((s) => g.sections[s.key]?.trim() ?? '')])
  return pick(src) !== pick(translated) || src.langs.some((l) => !translated.langs.includes(l))
}

/** 必須項目のうち未入力のもの */
export const missingRequired = (src: GuideSource) => SECTIONS.filter((s) => s.required && !src.sections[s.key]?.trim()).map((s) => s.title)
