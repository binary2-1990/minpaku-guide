<script setup lang="ts">
definePageMeta({ middleware: 'auth' })
useHead({ title: '管理画面' })
const route = useRoute()
const { data: me } = await useFetch('/api/me')
const { data: list } = await useFetch('/api/properties')
const name = ref('')
const error = ref('')
const busy = ref(false)
async function create() {
  error.value = ''
  busy.value = true
  try {
    const { id } = await $fetch('/api/properties', { method: 'POST', body: { name: name.value } })
    track('feature_use', { feature: 'create_property' })
    await navigateTo(`/dashboard/p/${id}`)
  } catch (e) {
    error.value = apiError(e)
  } finally {
    busy.value = false
  }
}
</script>
<template>
  <div class="page">
    <div class="wrap">
      <div class="dash-head">
        <div>
          <span class="eyebrow">Dashboard</span>
          <h1 style="font-size:26px;margin:0">物件の案内ページ</h1>
        </div>
        <span class="muted">{{ me?.email }}</span>
      </div>
      <div v-if="route.query.billing === 'success'" class="notice" style="margin-bottom:16px">お申し込みありがとうございます。有料プランが有効になりました（反映まで数秒かかることがあります）。</div>
      <BillingCard v-if="me" :me="me" />
      <div class="card" style="margin-top:16px">
        <table v-if="list?.length">
          <thead><tr><th>物件</th><th>翻訳</th><th /></tr></thead>
          <tbody>
            <tr v-for="p in list" :key="p.id">
              <td><NuxtLink :to="`/dashboard/p/${p.id}`"><strong>{{ p.name }}</strong></NuxtLink></td>
              <td><span v-if="p.translatedAt" class="tag ok">公開中</span><span v-else class="tag warn">未翻訳</span></td>
              <td style="text-align:right"><a :href="`/g/${p.slug}`" target="_blank" class="small">案内ページ</a></td>
            </tr>
          </tbody>
        </table>
        <p v-else class="muted" style="margin:0 0 8px">まだ物件がありません。物件名を入れて作成してください。</p>
        <form class="row" style="margin-top:16px" @submit.prevent="create">
          <input v-model="name" placeholder="物件名（例：Sakura House 浅草）" style="flex:1;min-width:220px" required>
          <button :disabled="busy">物件を追加</button>
        </form>
        <p v-if="error" class="err">{{ error }}</p>
      </div>
    </div>
  </div>
</template>
