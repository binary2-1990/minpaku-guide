<script setup lang="ts">
import { SECTIONS, type GuideText } from '~~/shared/guide'
defineProps<{
  text: GuideText
  lang: string
  facts: { address: string; checkin: string; checkout: string; wifiSsid: string; wifiPassword: string; hostPhone: string }
}>()
</script>
<template>
  <div class="guide" :lang="lang">
    <h1>{{ text.name }}</h1>
    <div class="facts">
      <div v-if="facts.checkin"><span>{{ text.labels.checkin }}</span><strong>{{ facts.checkin }}</strong></div>
      <div v-if="facts.checkout"><span>{{ text.labels.checkout }}</span><strong>{{ facts.checkout }}</strong></div>
      <div v-if="facts.wifiSsid"><span>{{ text.labels.wifi }}</span><strong>{{ facts.wifiSsid }}</strong></div>
      <div v-if="facts.wifiPassword"><span>{{ text.labels.password }}</span><strong>{{ facts.wifiPassword }}</strong></div>
    </div>
    <section v-for="s in SECTIONS.filter((x) => text.sections[x.key])" :key="s.key" class="sec">
      <h2>{{ text.sections[s.key]!.title }}</h2>
      <p>{{ text.sections[s.key]!.body }}</p>
    </section>
    <section class="sec emergency">
      <h2>{{ text.labels.host }}</h2>
      <p v-if="facts.hostPhone"><a :href="`tel:${facts.hostPhone.replace(/[^+\d]/g, '')}`">{{ facts.hostPhone }}</a></p>
      <div class="nums">
        <a href="tel:119"><b>119</b>{{ text.labels.fire }}</a>
        <a href="tel:110"><b>110</b>{{ text.labels.police }}</a>
      </div>
      <p v-if="facts.address" class="addr"><span>{{ text.labels.address }}</span>{{ facts.address }}</p>
    </section>
    <p v-if="text.labels.translatedNote" class="note">{{ text.labels.translatedNote }}</p>
  </div>
</template>
<style scoped>
.guide { max-width: 640px; margin: 0 auto; }
h1 { font-size: 26px; margin: 0 0 20px; }
.facts { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 24px; }
.facts div { background: #fff; border: 1px solid var(--line); border-radius: 10px; padding: 12px 14px; }
.facts span { display: block; font-size: 12px; color: var(--muted); letter-spacing: .04em; }
.facts strong { font-size: 17px; word-break: break-all; }
.sec { background: #fff; border: 1px solid var(--line); border-radius: 12px; padding: 18px 20px; margin-bottom: 12px; }
.sec h2 { font-size: 16px; color: var(--primary); margin: 0 0 8px; }
.sec p { white-space: pre-wrap; margin: 0; color: var(--ink); }
.emergency { border-color: var(--tint-2); background: var(--tint); }
.emergency a { font-weight: 700; font-size: 18px; }
.nums { display: flex; gap: 10px; margin: 12px 0; }
.nums a { flex: 1; background: #fff; border-radius: 10px; padding: 10px 12px; text-decoration: none; color: var(--ink); font-size: 13px; font-weight: 500; display: flex; align-items: baseline; gap: 10px; border: 1px solid var(--line); }
.nums b { font-size: 22px; color: var(--ng); }
.addr span { display: block; font-size: 12px; color: var(--muted); }
.note { font-size: 12px; color: var(--muted); text-align: center; margin-top: 20px; }
</style>
