import type { Listing } from '../interfaces'
import { getCategory } from '../data/categories'
import { formatNumber } from './format'

/** Kartta gösterilecek en fazla iki öne çıkan özellik: "145 m² · 3+1", "2021 · 58.000 km" */
export const highlights = (listing: Listing) => {
  const fields = getCategory(listing.category)?.fields.filter((f) => f.highlight) ?? []
  return fields
    .map((f) => {
      const v = listing.attributes[f.key]
      if (!v) return null
      if (f.key === 'garanti') return v === 'Var' ? 'Garantili' : null
      const value = f.type === 'number' && !f.raw ? formatNumber(v) : v
      return f.unit ? `${value} ${f.unit}` : value
    })
    .filter(Boolean)
    .slice(0, 2) as string[]
}
