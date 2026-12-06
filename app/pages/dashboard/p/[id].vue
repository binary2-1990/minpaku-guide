<script setup lang="ts">
import { GUIDE_LANGS, SECTIONS, missingRequired, type GuideLang, type GuideSource } from '~~/shared/guide'
definePageMeta({ middleware: 'auth' })
const route = useRoute()
const { data, refresh } = await useFetch(`/api/properties/${route.params.id}`)
const { refresh: refreshMe } = await useFetch('/api/me')
useHead({ title: () => data.value?.source.name ?? '物件' })
const src = ref<GuideSource>(JSON.parse(JSON.stringify(data.value!.source)))
const dirty = ref(false)
watch(src, () => (dirty.value = true), { deep: true })
const saving = ref(false)
const translating = ref(false)
const msg = ref('')
const error = ref('')
const missing = computed(() => missingRequired(src.value))
function toggle(code: GuideLang) {
  const l = src.value.langs
  src.value.langs = l.includes(code) ? l.filter((c) => c !== code) : l.length < 6 ? [...l, code] : l
}
async function save() {
  saving.value = true
  error.value = ''
  msg.value = ''
  try {
    await $fetch(`/api/properties/${route.params.id}`, { method: 'PUT', body: src.value })
    await refresh()
    dirty.value = false
    msg.value = '保存しました'
  } catch (e) {
    error.value = apiError(e)
  } finally {
    saving.value = false
  }
}
async function translate() {
  if (dirty.value) await save()
  if (error.value) return
  translating.value = true
  msg.value = ''
  try {
    track('feature_use', { feature: 'translate', langs: src.value.langs.join(',') })
    await $fetch(`/api/properties/${route.params.id}/translate`, { method: 'POST' })
    await refresh()
    await refreshMe()
    msg.value = '翻訳して公開しました'
  } catch (e) {
    error.value = apiError(e)
  } finally {
    translating.value = false
  }
}
async function remove() {
  if (!window.confirm('この物件を削除しますか？案内ページも見られなくなります。')) return
  await $fetch(`/api/properties/${route.params.id}`, { method: 'DELETE' })
  await navigateTo('/dashboard')
}
</script>
<template>
  <div v-if="data" class="page">
    <div class="wrap">
      <NuxtLink to="/dashboard" class="small">← 物件一覧へ</NuxtLink>
      <div class="dash-head" style="margin-top:12px">
        <div>
          <span class="eyebrow">Property</span>
          <h1 style="font-size:26px;margin:0">{{ data.source.name }}</h1>
        </div>
        <div class="row">
          <a :href="`/g/${data.slug}`" target="_blank" class="btn secondary sm">案内ページを開く</a>
          <a :href="`/g/${data.slug}/sheet`" target="_blank" class="btn secondary sm">印刷用シート</a>
        </div>
      </div>

      <div class="grid-edit">
        <div>
          <div class="card">
            <h2 style="font-size:17px">基本情報</h2>
            <label>物件名</label><input v-model="src.name">
            <label>住所（タクシーで見せる用）</label><input v-model="src.address" placeholder="東京都台東区浅草1-2-3 さくらハイツ201">
            <div class="grid2" style="gap:12px">
              <div><label>チェックイン</label><input v-model="src.checkin" placeholder="15:00"></div>
              <div><label>チェックアウト</label><input v-model="src.checkout" placeholder="10:00"></div>
              <div><label>Wi-Fi 名（SSID）</label><input v-model="src.wifiSsid"></div>
              <div><label>Wi-Fi パスワード</label><input v-model="src.wifiPassword"></div>
            </div>
            <label>困ったときの連絡先（電話・WhatsApp等）</label><input v-model="src.hostPhone" placeholder="+81-90-0000-0000">
          </div>
          <div class="card">
            <h2 style="font-size:17px">ハウスルール</h2>
            <p class="muted" style="margin:0">日本語で書けば、選んだ言語に翻訳されます。「必須」は住宅宿泊事業法で宿泊者への説明が求められている内容です。</p>
            <div v-for="s in SECTIONS" :key="s.key">
              <label>
                {{ s.title }}
                <span v-if="s.required" class="tag" style="margin-left:6px">必須</span>
                <button v-if="s.example && !src.sections[s.key]" type="button" class="quiet sm" style="margin-left:6px" @click="src.sections[s.key] = s.example">例文を入れる</button>
              </label>
              <textarea v-model="src.sections[s.key]" rows="3" :placeholder="s.hint" style="min-height:90px" />
            </div>
          </div>
        </div>
        <aside>
          <div class="card sticky">
            <h2 style="font-size:17px">言語と公開</h2>
            <div class="langs">
              <button v-for="l in GUIDE_LANGS" :key="l.code" type="button" :class="['lang', { on: src.langs.includes(l.code) }]" @click="toggle(l.code)">{{ l.ja }}</button>
            </div>
            <p class="hint">6言語まで。日本語の原文も案内ページに表示されます。</p>
            <div v-if="missing.length" class="notice warn small" style="margin-top:12px">未入力の必須項目：{{ missing.join('、') }}</div>
            <div class="stack" style="margin-top:16px">
              <button class="secondary" :disabled="saving || !dirty" @click="save">{{ saving ? '保存中…' : '下書きを保存' }}</button>
              <button :disabled="translating || missing.length > 0 || (!data.needsTranslation && !dirty)" @click="translate">{{ translating ? '翻訳しています（30秒〜1分）…' : '翻訳して公開' }}</button>
            </div>
            <p class="hint">翻訳するたびに1回分を使います。原稿を変えていなければ再翻訳は不要です。</p>
            <p v-if="msg" class="ok">{{ msg }}</p>
            <p v-if="error" class="err">{{ error }}</p>
            <hr style="margin:20px 0">
            <div class="muted">最終翻訳：{{ data.translatedAt ? new Date(data.translatedAt).toLocaleString('ja-JP') : 'まだ' }}</div>
            <div v-if="data.translatedAt" style="margin-top:12px;text-align:center">
              <img :src="`/api/qr/${data.slug}.svg`" alt="案内ページのQRコード" width="160" height="160">
              <div class="hint">このQRを室内に貼るか、予約確定メッセージでURLを送ってください。</div>
            </div>
            <button class="quiet sm" style="margin-top:16px" @click="remove">物件を削除</button>
          </div>
        </aside>
      </div>
    </div>
  </div>
</template>
<style scoped>
.grid-edit { display: grid; grid-template-columns: minmax(0, 1fr) 320px; gap: 20px; align-items: start; }
.grid-edit .card + .card { margin-top: 16px; }
@media (max-width: 900px) { .grid-edit { grid-template-columns: 1fr; } }
.sticky { position: sticky; top: 76px; }
.langs { display: flex; flex-wrap: wrap; gap: 6px; }
.lang { background: #fff; color: var(--ink-2); border: 1px solid var(--line); font-weight: 500; padding: 6px 12px; font-size: 13px; }
.lang:hover { background: var(--tint); color: var(--primary); border-color: var(--tint-2); }
.lang.on { background: var(--primary); color: #fff; border-color: var(--primary); }
</style>
