import type { GuideText } from './guide'

/** LPのデモ用（AIを使わない固定の見本） */
export const DEMO_FACTS = { address: '東京都台東区浅草1-2-3', checkin: '15:00', checkout: '10:00', wifiSsid: 'Sakura-Guest', wifiPassword: 'asakusa2026', hostPhone: '+81-90-0000-0000' }

export const DEMO_TEXTS: Record<string, GuideText> = {
  ja: {
    name: 'Sakura House 浅草',
    labels: { checkin: 'チェックイン', checkout: 'チェックアウト', wifi: 'Wi-Fi', password: 'パスワード', host: '困ったときの連絡先', address: '住所', fire: '火事・救急', police: '警察', translatedNote: '' },
    sections: {
      noise: { title: '騒音について', body: '22時から8時までは、室内でも大きな声や音楽は控えてください。ベランダや廊下での会話はご遠慮ください。' },
      garbage: { title: 'ゴミの出し方', body: 'ゴミは分別してキッチンの袋に入れてください。建物のゴミ置き場には出さないでください。' },
      fire: { title: '火の元・禁煙', body: '室内・ベランダともに全面禁煙です。消火器は玄関の横にあります。' },
    },
  },
  en: {
    name: 'Sakura House Asakusa',
    labels: { checkin: 'Check-in', checkout: 'Check-out', wifi: 'Wi-Fi', password: 'Password', host: 'Contact if you need help', address: 'Address', fire: 'Fire / Ambulance', police: 'Police', translatedNote: 'This guide was machine-translated from the original Japanese.' },
    sections: {
      noise: { title: 'Noise', body: 'From 10 pm to 8 am, please keep your voice and music low, even inside the room. Please do not talk on the balcony or in the hallway.' },
      garbage: { title: 'Garbage', body: 'Please sort your garbage and put it in the bags in the kitchen. Do not take it to the building’s garbage area.' },
      fire: { title: 'Fire safety and smoking', body: 'Smoking is not allowed anywhere, including the balcony. The fire extinguisher is next to the entrance.' },
    },
  },
  'zh-Hans': {
    name: 'Sakura House 浅草',
    labels: { checkin: '入住', checkout: '退房', wifi: 'Wi-Fi', password: '密码', host: '遇到问题时的联系方式', address: '地址', fire: '火警・急救', police: '报警', translatedNote: '本指南由日语原文机器翻译而成。' },
    sections: {
      noise: { title: '关于噪音', body: '晚上10点至早上8点，即使在室内也请勿大声说话或播放音乐。请勿在阳台或走廊交谈。' },
      garbage: { title: '垃圾处理', body: '请将垃圾分类后放入厨房的袋子里。请勿丢到楼内的垃圾站。' },
      fire: { title: '用火安全・禁烟', body: '室内及阳台全面禁烟。灭火器在玄关旁边。' },
    },
  },
  ko: {
    name: 'Sakura House 아사쿠사',
    labels: { checkin: '체크인', checkout: '체크아웃', wifi: 'Wi-Fi', password: '비밀번호', host: '문제가 있을 때 연락처', address: '주소', fire: '화재・구급', police: '경찰', translatedNote: '이 안내는 일본어 원문을 기계 번역한 것입니다.' },
    sections: {
      noise: { title: '소음 안내', body: '밤 10시부터 아침 8시까지는 실내에서도 큰 소리나 음악을 삼가 주세요. 베란다나 복도에서의 대화는 자제해 주세요.' },
      garbage: { title: '쓰레기 버리는 방법', body: '쓰레기는 분리하여 주방의 봉투에 넣어 주세요. 건물의 쓰레기장에는 버리지 마세요.' },
      fire: { title: '화기・금연', body: '실내와 베란다 모두 전면 금연입니다. 소화기는 현관 옆에 있습니다.' },
    },
  },
}
