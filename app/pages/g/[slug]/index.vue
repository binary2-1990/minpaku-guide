<script setup lang="ts">
import { guideLangOf } from '~~/shared/guide'
definePageMeta({ layout: 'bare' })
const route = useRoute()
const { data, error } = await useFetch(`/api/public/${route.params.slug}`)
const langs = computed(() => Object.keys(data.value?.texts ?? {}))
const lang = ref(typeof route.query.lang === 'string' ? route.query.lang : '')
onMounted(() => {
  if (lang.value && langs.value.includes(lang.value)) return
  const nav = navigator.language.toLowerCase()
  const guess = nav.startsWith('zh') ? (/(tw|hk|hant)/.test(nav) ? 'zh-Hant' : 'zh-Hans') : nav.slice(0, 2)
  lang.value = langs.value.includes(guess) ? guess : langs.value.includes('en') ? 'en' : 'ja'
})
const current = computed(() => data.value?.texts[lang.value || 'ja'] ?? data.value?.texts.ja)
useHead({ title: () => current.value?.name ?? 'Guide', meta: [{ name: 'robots', content: 'noindex' }], htmlAttrs: { lang: () => lang.value || 'ja' } })
const label = (code: string) => (code === 'ja' ? '日本語' : guideLangOf(code)?.native ?? code)
</script>
<template>
  <div class="gpage">
    <div v-if="error" class="wrap page center"><p>This page is not available.</p></div>
    <template v-else-if="data && current">
      <nav class="langbar">
        <button v-for="code in langs" :key="code" :class="{ on: code === (lang || 'ja') }" @click="lang = code">{{ label(code) }}</button>
      </nav>
      <div class="wrap" style="padding-top:24px;padding-bottom:48px">
        <GuideView :text="current" :lang="lang || 'ja'" :facts="data.facts" />
      </div>
    </template>
  </div>
</template>
<style scoped>
.gpage { min-height: 100vh; background: var(--bg); }
.langbar { position: sticky; top: 0; z-index: 5; display: flex; gap: 6px; overflow-x: auto; padding: 10px 16px; background: rgba(246, 251, 254, .92); backdrop-filter: blur(8px); border-bottom: 1px solid var(--line); }
.langbar button { flex: 0 0 auto; background: #fff; color: var(--ink-2); border: 1px solid var(--line); font-weight: 500; padding: 6px 14px; font-size: 13px; }
.langbar button.on { background: var(--primary); color: #fff; border-color: var(--primary); }
</style>
