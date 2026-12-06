<script setup lang="ts">
import { SITE } from '~~/shared/site'
import { DEMO_FACTS, DEMO_TEXTS } from '~~/shared/demo'
useHead({ title: `${SITE.name}｜民泊のハウスルールを多言語の案内ページとQRに` })
const LABEL: Record<string, string> = { ja: '日本語', en: 'English', 'zh-Hans': '简体中文', ko: '한국어' }
const lang = ref('en')
function pick(code: string) {
  lang.value = code
  track('demo_use', { lang: code })
}
const faqs = [
  ['どんな言語に対応していますか？', '英語、中国語（簡体字・繁体字）、韓国語、タイ語、ベトナム語、インドネシア語、フランス語、スペイン語、ドイツ語の10言語から、1物件につき6言語まで選べます。日本語の原文も表示されます。'],
  ['住宅宿泊事業法の説明義務はこれで足りますか？', '法律で外国語での説明が求められている騒音・ゴミ・火災防止・設備の使い方・交通・災害時の連絡先を、項目として漏れなく書けるようにしています。ただし、説明の方法や内容が十分かどうかの最終判断は、届出先の自治体のルールもあわせてご確認ください。'],
  ['宿泊者はアプリを入れる必要がありますか？', '不要です。QRコードを読み取るか、URLを開くだけで、スマホの言語設定に合わせた言語で表示されます。'],
  ['ルールを変えたらどうなりますか？', '日本語を直して「翻訳して公開」を押すと、すべての言語が更新されます。QRコードとURLは変わらないので、貼り直しは不要です。'],
  ['解約はどうすればいいですか？', '管理画面の「支払い方法・解約」からいつでも手続きできます。解約後も、無料プランの範囲（1物件）で案内ページは表示され続けます。'],
]
</script>

<template>
  <div>
    <section class="hero">
      <div class="wrap hero-grid">
        <div>
          <span class="eyebrow">民泊・小さな宿のホストへ</span>
          <h1>ハウスルールを、ゲストの言葉で。</h1>
          <p class="lead">騒音・ゴミ・火の元・設備・緊急時のルールを日本語で書くだけ。英語・中国語・韓国語などの案内ページと、部屋に貼るQRコードの印刷シートを作ります。</p>
          <div class="row">
            <NuxtLink to="/login" class="btn lg arrow" data-track="hero">無料で作ってみる</NuxtLink>
            <a href="#demo" class="btn lg secondary" data-track="hero_demo">ゲストの画面を見る</a>
          </div>
          <p class="note">無料プランで1物件まで。クレジットカード登録は不要です。</p>
        </div>
        <div class="phone" aria-hidden="true">
          <div class="langbar"><span v-for="c in ['ja', 'en', 'zh-Hans', 'ko']" :key="c" :class="{ on: c === 'en' }">{{ LABEL[c] }}</span></div>
          <div style="padding:16px"><GuideView :text="DEMO_TEXTS.en!" lang="en" :facts="DEMO_FACTS" /></div>
        </div>
      </div>
    </section>

    <section class="section line">
      <div class="wrap grid2" style="align-items:center">
        <div>
          <span class="eyebrow">Background</span>
          <h2>外国語での説明は、民泊ホストの義務です。</h2>
          <p class="lead">住宅宿泊事業法では、騒音やゴミなど周辺の生活環境への配慮と、設備の使い方・交通手段・災害時の連絡先を、外国人の宿泊者には外国語で案内することが求められています。届出住宅は全国で44,555件（2026年11月）あります。</p>
          <p class="muted">参照：住宅宿泊事業法 第7条・第9条、観光庁「民泊制度ポータルサイト」</p>
        </div>
        <div class="card">
          <table>
            <thead><tr><th>案内が必要な内容</th><th>ハウスガイドの項目</th></tr></thead>
            <tbody>
              <tr><td>騒音の防止</td><td>騒音について</td></tr>
              <tr><td>ゴミの処理</td><td>ゴミの出し方</td></tr>
              <tr><td>火災の防止</td><td>火の元・禁煙</td></tr>
              <tr><td>設備の使用方法</td><td>設備の使い方</td></tr>
              <tr><td>移動のための交通手段</td><td>交通・行き方</td></tr>
              <tr><td>火災・地震などの通報連絡先</td><td>緊急時（119・110・ホスト連絡先）</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <section id="demo" class="section tint">
      <div class="wrap">
        <span class="eyebrow">Guest view</span>
        <h2>ゲストが見る画面</h2>
        <p class="lead">QRを読み取ると、スマホの言語に合わせて表示されます。言語を切り替えてみてください。</p>
        <div class="row" style="margin:20px 0">
          <button v-for="c in Object.keys(DEMO_TEXTS)" :key="c" :class="c === lang ? '' : 'secondary'" class="sm" @click="pick(c)">{{ LABEL[c] }}</button>
        </div>
        <div class="card" style="max-width:680px;background:var(--bg)"><GuideView :text="DEMO_TEXTS[lang]!" :lang="lang" :facts="DEMO_FACTS" /></div>
      </div>
    </section>

    <section id="how" class="section">
      <div class="wrap">
        <span class="eyebrow">How it works</span>
        <h2>使い方は3ステップ</h2>
        <div class="steps" style="margin-top:32px">
          <div><h3>日本語でルールを書く</h3><p>項目ごとに入力欄があり、例文も入れられます。書き漏れがあると知らせます。</p></div>
          <div><h3>言語を選んで公開</h3><p>最大6言語。ボタン1つで翻訳され、物件ごとの案内ページができます。</p></div>
          <div><h3>QRを貼る・URLを送る</h3><p>印刷用シートを玄関に貼るか、予約確定のメッセージでURLを送るだけです。</p></div>
        </div>
      </div>
    </section>

    <PricingSection
      :free-items="[`物件 ${SITE.properties.free}件`, `翻訳 月${SITE.limits.free}回`, '案内ページ・QRコード・印刷シート', '最大6言語']"
      :paid-items="[`物件 ${SITE.properties.paid}件まで`, `翻訳 月${SITE.limits.paid}回まで`, '案内ページ・QRコード・印刷シート', '最大6言語']"
    />

    <section id="faq" class="section line">
      <div class="wrap mid">
        <span class="eyebrow">FAQ</span>
        <h2>よくある質問</h2>
        <details v-for="[q, a] in faqs" :key="q"><summary>{{ q }}</summary><p>{{ a }}</p></details>
      </div>
    </section>

    <section class="section tint center">
      <div class="wrap mid">
        <h2>まずは1物件、無料で作ってみてください。</h2>
        <p class="lead">登録はメールアドレスだけ。作った案内ページは無料プランのまま使い続けられます。</p>
        <NuxtLink to="/login" class="btn lg arrow" data-track="footer">無料で作ってみる</NuxtLink>
      </div>
    </section>
  </div>
</template>
<style scoped>
.phone { max-width: 360px; margin: 0 auto; height: 560px; overflow: hidden; border-radius: 32px; border: 8px solid #0d2b3c; background: var(--bg); box-shadow: 0 30px 60px -30px rgba(31, 128, 180, .45); position: relative; zoom: .92; }
.phone::after { content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 80px; background: linear-gradient(transparent, var(--bg)); }
.phone .langbar { display: flex; gap: 6px; padding: 10px 12px; border-bottom: 1px solid var(--line); background: #fff; }
.phone .langbar span { font-size: 11px; padding: 4px 10px; border-radius: 999px; border: 1px solid var(--line); color: var(--ink-2); }
.phone .langbar span.on { background: var(--primary); color: #fff; border-color: var(--primary); }
.phone :deep(h1) { font-size: 20px; }
</style>
