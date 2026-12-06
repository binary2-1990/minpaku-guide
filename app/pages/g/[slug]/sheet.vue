<script setup lang="ts">
definePageMeta({ layout: 'bare' })
const route = useRoute()
const { data } = await useFetch(`/api/public/${route.params.slug}`)
useHead({ title: '印刷用シート', meta: [{ name: 'robots', content: 'noindex' }] })
const printPage = () => window.print()
const texts = computed(() => Object.entries(data.value?.texts ?? {}))
</script>
<template>
  <div v-if="data" class="sheet">
    <div class="no-print bar"><button @click="printPage">印刷する</button><span class="muted">A4縦で印刷して、玄関やリビングに貼ってください。</span></div>
    <div class="paper">
      <h1>{{ data.texts.ja?.name }}</h1>
      <div class="qrtop">
        <img :src="`/api/qr/${route.params.slug}.svg`" alt="QR" width="230" height="230">
        <div class="scan">
          <p><strong>House rules &amp; guide</strong></p>
          <p>ハウスルールと案内</p>
          <p>入住须知 ・ 入住須知</p>
          <p>이용 안내</p>
          <p class="muted small">Scan the QR code with your phone camera.</p>
        </div>
      </div>
      <table>
        <tbody>
          <tr v-if="data.facts.wifiSsid"><th>Wi-Fi</th><td>{{ data.facts.wifiSsid }}</td></tr>
          <tr v-if="data.facts.wifiPassword"><th>Password</th><td>{{ data.facts.wifiPassword }}</td></tr>
          <tr v-if="data.facts.checkout"><th>Check-out / チェックアウト</th><td>{{ data.facts.checkout }}</td></tr>
          <tr v-if="data.facts.hostPhone"><th>Host / 連絡先</th><td>{{ data.facts.hostPhone }}</td></tr>
          <tr><th>Fire・Ambulance / 火事・救急</th><td>119</td></tr>
          <tr><th>Police / 警察</th><td>110</td></tr>
        </tbody>
      </table>
      <div class="quiet-rule">
        <p v-for="[code, t] in texts" :key="code"><b>{{ t.sections.noise?.title }}</b> {{ t.sections.noise?.body.split('\n')[0] }}</p>
      </div>
    </div>
  </div>
</template>
<style scoped>
.sheet { background: #eef5f9; min-height: 100vh; padding: 24px 12px; }
.bar { max-width: 794px; margin: 0 auto 16px; display: flex; gap: 12px; align-items: center; }
.paper { background: #fff; max-width: 794px; margin: 0 auto; padding: 48px; border-radius: 4px; box-shadow: var(--shadow); }
h1 { font-size: 28px; text-align: center; margin-bottom: 28px; }
.qrtop { display: flex; gap: 32px; align-items: center; justify-content: center; margin-bottom: 28px; }
.scan p { margin: 2px 0; font-size: 17px; }
table { font-size: 16px; margin-bottom: 24px; }
th { width: 45%; color: var(--ink-2); }
td { font-weight: 700; font-size: 18px; }
.quiet-rule { border-top: 3px solid var(--sky); padding-top: 16px; }
.quiet-rule p { font-size: 13px; margin: 0 0 6px; color: var(--ink-2); }
.quiet-rule b { color: var(--primary); margin-right: 6px; }
@media print { .sheet { background: #fff; padding: 0; } .paper { box-shadow: none; padding: 0; } }
</style>
