import type { Listing, ListingFilters, SortKey } from '../interfaces'
import { normalize } from './format'

export const DEFAULT_FILTERS: ListingFilters = {
  q: '',
  category: '',
  subcategory: '',
  city: '',
  minPrice: '',
  maxPrice: '',
  sort: 'newest',
}

export const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: 'newest', label: 'En yeni' },
  { value: 'oldest', label: 'En eski' },
  { value: 'price-asc', label: 'Fiyat: düşükten yükseğe' },
  { value: 'price-desc', label: 'Fiyat: yüksekten düşüğe' },
]

/** URL'deki ?q=...&category=... parametrelerini filtre nesnesine çevirir */
export const filtersFromParams = (params: URLSearchParams): ListingFilters => {
  const sort = params.get('sort') as SortKey | null
  return {
    q: params.get('q') ?? '',
    category: (params.get('category') as ListingFilters['category']) ?? '',
    subcategory: params.get('subcategory') ?? '',
    city: params.get('city') ?? '',
    minPrice: params.get('minPrice') ?? '',
    maxPrice: params.get('maxPrice') ?? '',
    sort: sort && SORT_OPTIONS.some((o) => o.value === sort) ? sort : 'newest',
  }
}

export const filtersToParams = (filters: ListingFilters) => {
  const params = new URLSearchParams()
  Object.entries(filters).forEach(([key, value]) => {
    if (value && !(key === 'sort' && value === 'newest')) params.set(key, value)
  })
  return params
}

export const applyFilters = (listings: Listing[], f: ListingFilters): Listing[] => {
  const words = normalize(f.q).split(/\s+/).filter(Boolean)
  const min = f.minPrice ? Number(f.minPrice) : null
  const max = f.maxPrice ? Number(f.maxPrice) : null

  const result = listings.filter((l) => {
    if (f.category && l.category !== f.category) return false
    if (f.subcategory && l.subcategory !== f.subcategory) return false
    if (f.city && l.city !== f.city) return false
    if (min !== null && l.price < min) return false
    if (max !== null && l.price > max) return false
    if (words.length) {
      const haystack = normalize(
        [l.title, l.description, l.city, l.district, l.subcategory, ...Object.values(l.attributes)].join(' '),
      )
      if (!words.every((w) => haystack.includes(w))) return false
    }
    return true
  })

  const byDate = (a: Listing, b: Listing) => +new Date(b.createdAt) - +new Date(a.createdAt)
  switch (f.sort) {
    case 'oldest':
      return result.sort((a, b) => -byDate(a, b))
    case 'price-asc':
      return result.sort((a, b) => a.price - b.price)
    case 'price-desc':
      return result.sort((a, b) => b.price - a.price)
    default:
      return result.sort(byDate)
  }
}

export const activeFilterCount = (f: ListingFilters) =>
  [f.q, f.category, f.subcategory, f.city, f.minPrice, f.maxPrice].filter(Boolean).length
