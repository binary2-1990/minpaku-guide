/** サービスごとに変える設定はここに集約する */
export const SITE = {
  /** 計測・識別用のID（リポジトリ名と同じ） */
  id: 'minpaku-guide',
  name: 'ハウスガイド',
  shortName: 'ハウスガイド',
  description: '民泊・小さな宿のハウスルール（騒音・ゴミ・火の元・設備・緊急時）を日本語で入力するだけで、英語・中国語・韓国語などの案内ページ、QRコード、印刷用シートを作ります。',
  priceMonthly: 980,
  priceYearly: 9800,
  /** 1か月あたりの翻訳回数（無料・有料） */
  limits: { free: 3, paid: 30 },
  /** 登録できる物件数（無料・有料） */
  properties: { free: 1, paid: 10 },
  serviceSummary:
    '本サービスは、利用者が入力した宿泊施設の案内文を、AIにより外国語に翻訳し、宿泊者向けの案内ページ・QRコード・印刷用シートとして提供するものです。',
  disclaimer:
    'AIによる翻訳には誤りが含まれる可能性があります。案内の内容および住宅宿泊事業法その他の法令に基づく説明義務の履行については利用者が責任を負うものとし、本サービスはその履行を保証するものではありません。',
  extraTokushoho: [] as [string, string][],
  dataHandling: '入力された案内文と翻訳結果を、物件を削除するまで保存し、案内ページで表示します。案内ページはURLを知っている人なら誰でも見られます（検索エンジンには載せません）。',
} as const

export const yen = (n: number) => `${n.toLocaleString('ja-JP')}円`
export const priceLabel = `月額${yen(SITE.priceMonthly)}（税込）／年額${yen(SITE.priceYearly)}（税込）`
