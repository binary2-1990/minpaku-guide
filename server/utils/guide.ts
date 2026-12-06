import { z } from 'zod'
import { GUIDE_LANG_CODES, SECTIONS } from '~~/shared/guide'

const s = (max: number) => z.string().trim().max(max)

export const SourceSchema = z.object({
  name: s(100).min(1, '物件名を入力してください'),
  address: s(300),
  checkin: s(20),
  checkout: s(20),
  wifiSsid: s(100),
  wifiPassword: s(100),
  hostPhone: s(40),
  sections: z.object(Object.fromEntries(SECTIONS.map((x) => [x.key, s(2000).optional()]))),
  langs: z.array(z.enum(GUIDE_LANG_CODES)).min(1, '言語を1つ以上選んでください').max(6, '言語は6つまでです'),
})
