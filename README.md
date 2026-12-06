# ハウスガイド（minpaku-guide）

民泊・小さな宿のホストが、騒音・ゴミ・火の元・設備・交通・緊急時のルールを日本語で入力すると、最大6言語の案内ページ（宿泊者はQRやURLで開く）、QRコード、部屋に貼るA4の印刷用シートを作るサービス。運営は binary2。

- 料金：無料（1物件・月3回翻訳）／有料 月額980円・年額9,800円（10物件・月30回翻訳）
- 対応言語：英語、中国語（簡体・繁体）、韓国語、タイ語、ベトナム語、インドネシア語、フランス語、スペイン語、ドイツ語
- 翻訳は「翻訳して公開」を押したときだけ実行し、結果をD1に保存。宿泊者が見るときはAIを使わないので、閲覧数が増えても費用は増えない
- Wi-Fiや時刻など翻訳不要の項目を変えても再翻訳は不要（`needsTranslation`）
- 案内ページは推測されにくいURL（`/g/<ランダム>`）で、`noindex`
- LPのゲスト画面デモは固定データ（`shared/demo.ts`）

## 選んだ理由

- 住宅宿泊事業法は、騒音・ゴミ・火災防止などの説明と、設備の使い方・交通手段・災害時の連絡先の案内を、外国人宿泊者には外国語で行うよう求めている（第7条・第9条）
- 届出住宅は44,555件（2026年11月16日時点、観光庁）。ホストの多くは個人や小規模事業者で、翻訳の手間がかかっている
- 一度作れば宿泊者が見るだけなので、運用も費用もほぼかからない

## 構成

- Nuxt 4（Vue）を Cloudflare Workers で動かす（`nitro preset: cloudflare_module`）
- DB は Cloudflare D1（SQLite）＋ Drizzle ORM。マイグレーションは `migrations/`
- ログインはメールのリンク（パスワードなし）。メール送信は Resend の HTTP API
- 決済は Stripe Checkout ＋ カスタマーポータル（解約・カード変更はStripe側の画面）
- AI は Claude API（`claude-opus-5-5`）。拒否時はサーバー側で自動フォールバック
- アクセス解析は GA4（`NUXT_PUBLIC_GA_ID` を入れたときだけ有効）。イベント：`cta_click`（`cta`=場所）、`demo_use`、`sign_up_start`、`login`、`begin_checkout`、`feature_use`。全サービス共通の名前で、`service_name` パラメータでサービスを区別

固定費は Cloudflare の無料枠（Workers 10万リクエスト/日、D1 5GB）と Resend の無料枠（月3,000通）で 0 円。かかるのは Claude API の従量課金と Stripe 手数料（3.6%）だけです。

## ローカルで動かす

```bash
npm install
cp .dev.vars.example .dev.vars   # NUXT_SESSION_PASSWORD だけは必ず32文字以上を入れる
npm run db:migrate                # ローカルD1にテーブル作成
npm run dev                       # http://localhost:3000
```

- メール設定（`NUXT_RESEND_API_KEY`）が空の間は、ログインリンクが画面に表示されます。
- Claude APIキー（`NUXT_ANTHROPIC_API_KEY`）が空の間は、開発用の簡易結果で画面を確認できます。
- テスト：`npm test`

## 本番公開（初回だけ）

いちばん早い方法：`cp .launch.env.example .launch.env` で値を入れて `./scripts/launch.sh`。D1作成、Stripeの商品・価格・Webhook作成、設定の書き換え、デプロイ、秘密の値の登録まで1回で行います（再実行しても安全。Stripeのキーをテスト用から本番用に替えて再実行すると、本番側に作り直します）。手作業でやる場合は以下。


1. Cloudflare にログイン：`npx wrangler login`
2. D1 を作成：`npx wrangler d1 create <wrangler.jsonc の database_name>` → 表示された `database_id` を `wrangler.jsonc` に貼る
3. シークレット登録（それぞれ聞かれた値を貼る）
   ```bash
   npx wrangler secret put NUXT_SESSION_PASSWORD
   npx wrangler secret put NUXT_ANTHROPIC_API_KEY
   npx wrangler secret put NUXT_STRIPE_SECRET_KEY
   npx wrangler secret put NUXT_STRIPE_WEBHOOK_SECRET
   npx wrangler secret put NUXT_RESEND_API_KEY
   ```
4. 公開する値は `wrangler.jsonc` の `vars` に書く（`NUXT_PUBLIC_SITE_URL`、`NUXT_PUBLIC_SELLER_EMAIL`、`NUXT_PUBLIC_GA_ID`、`NUXT_STRIPE_PRICE_ID`、`NUXT_STRIPE_PRICE_ID_YEARLY`、`NUXT_MAIL_FROM`）
5. `npm run deploy`（ビルド → D1マイグレーション → デプロイ）
6. Stripe：商品を作り、月額・年額の価格IDを4.に設定。Webhook の送信先を `https://<ドメイン>/api/billing/webhook`、イベントを `customer.subscription.created / updated / deleted` にする。カスタマーポータルを有効化
7. Resend：送信元ドメインを認証し、`NUXT_MAIL_FROM` をそのドメインのアドレスにする

2回目以降は `npm run deploy` だけです。

## 運用で必要なこと

- 基本はなし。問い合わせはメールで受けるだけ
- Claude API の利用額は Anthropic Console で上限を設定しておくと安心
- 利用回数の上限は `shared/site.ts` の `limits` で変更
