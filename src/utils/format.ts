const priceFormatter = new Intl.NumberFormat('tr-TR', { maximumFractionDigits: 0 })

/** 3450000 → "3.450.000 TL" (sayı ile birim arasında bölünmeyen boşluk) */
export const formatPrice = (value: number) => `${priceFormatter.format(value)} TL`

export const formatNumber = (value: number | string) => {
  const n = typeof value === 'string' ? Number(value) : value
  return Number.isFinite(n) ? priceFormatter.format(n) : String(value)
}

const dateFormatter = new Intl.DateTimeFormat('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })

export const formatDate = (iso: string) => dateFormatter.format(new Date(iso))

/** "3 gün önce", "Bugün" gibi kısa göreli tarih */
export const timeAgo = (iso: string) => {
  const diff = Date.now() - new Date(iso).getTime()
  const day = 86_400_000
  if (diff < day) return 'Bugün'
  if (diff < 2 * day) return 'Dün'
  if (diff < 30 * day) return `${Math.floor(diff / day)} gün önce`
  return formatDate(iso)
}

/** Türkçe karakterlere duyarlı küçük harf: arama için */
export const normalize = (s: string) => s.toLocaleLowerCase('tr').normalize('NFC')
