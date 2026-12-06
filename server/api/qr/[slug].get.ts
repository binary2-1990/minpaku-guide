import QRCode from 'qrcode'

/** 案内ページのQRコード（SVG） */
export default defineEventHandler(async (event) => {
  const slug = getRouterParam(event, 'slug')!.replace(/\.svg$/, '')
  if (!/^[a-z0-9]{4,20}$/.test(slug)) throw createError({ statusCode: 400 })
  const url = `${useRuntimeConfig(event).public.siteUrl.replace(/\/$/, '')}/g/${slug}`
  const svg = await QRCode.toString(url, { type: 'svg', margin: 1, errorCorrectionLevel: 'M', color: { dark: '#0d2b3c', light: '#ffffff' } })
  setHeader(event, 'Content-Type', 'image/svg+xml')
  setHeader(event, 'Cache-Control', 'public, max-age=86400')
  return svg
})
