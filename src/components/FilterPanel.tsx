import type { ListingFilters } from '../interfaces'
import { CATEGORIES, CITIES, getCategory } from '../data/categories'
import { DEFAULT_FILTERS, activeFilterCount } from '../utils/filter'

interface Props {
  filters: ListingFilters
  onChange: (next: ListingFilters) => void
  idPrefix?: string
}

/** İlan listesindeki filtreler: kategori, alt kategori, şehir, fiyat aralığı ve kelime. */
export function FilterPanel({ filters, onChange, idPrefix = 'f' }: Props) {
  const set = <K extends keyof ListingFilters>(key: K, value: ListingFilters[K]) => {
    const next = { ...filters, [key]: value }
    if (key === 'category') next.subcategory = ''
    onChange(next)
  }
  const category = filters.category ? getCategory(filters.category) : undefined
  const count = activeFilterCount(filters)

  return (
    <div className="flex flex-col gap-7">
      <div>
        <label htmlFor={`${idPrefix}-q`} className="mb-2 block text-[0.9rem] font-semibold">
          Kelime ile ara
        </label>
        <input
          id={`${idPrefix}-q`}
          type="search"
          className="field"
          placeholder="Başlık, marka, semt…"
          value={filters.q}
          onChange={(e) => set('q', e.target.value)}
        />
      </div>

      <fieldset>
        <legend className="mb-3 text-[0.9rem] font-semibold">Kategori</legend>
        <div className="flex flex-col gap-1">
          {[{ id: '' as const, name: 'Tümü' }, ...CATEGORIES].map((c) => {
            const checked = filters.category === c.id
            return (
              <label
                key={c.id || 'all'}
                className={`flex min-h-[44px] cursor-pointer items-center gap-3 rounded-[10px] px-3 transition-colors duration-200 ${
                  checked ? 'bg-ink text-ground' : 'hover:bg-[#ebe6dd]'
                }`}
              >
                <input
                  type="radio"
                  name={`${idPrefix}-category`}
                  value={c.id}
                  checked={checked}
                  onChange={() => set('category', c.id)}
                  className="sr-only"
                />
                <span
                  aria-hidden="true"
                  className={`size-3 rounded-[3px] ${checked ? 'bg-aqua' : 'ring-[1.5px] ring-ink/40'}`}
                />
                <span className="font-medium">{c.name}</span>
              </label>
            )
          })}
        </div>
      </fieldset>

      {category && (
        <div>
          <label htmlFor={`${idPrefix}-sub`} className="mb-2 block text-[0.9rem] font-semibold">
            Alt kategori
          </label>
          <select
            id={`${idPrefix}-sub`}
            className="field"
            value={filters.subcategory}
            onChange={(e) => set('subcategory', e.target.value)}
          >
            <option value="">Tümü</option>
            {category.subcategories.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>
      )}

      <div>
        <label htmlFor={`${idPrefix}-city`} className="mb-2 block text-[0.9rem] font-semibold">
          Şehir
        </label>
        <select
          id={`${idPrefix}-city`}
          className="field"
          value={filters.city}
          onChange={(e) => set('city', e.target.value)}
        >
          <option value="">Tüm Türkiye</option>
          {CITIES.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </div>

      <fieldset>
        <legend className="mb-2 text-[0.9rem] font-semibold">Fiyat aralığı (TL)</legend>
        <div className="grid grid-cols-2 gap-2">
          <label className="sr-only" htmlFor={`${idPrefix}-min`}>
            En az
          </label>
          <input
            id={`${idPrefix}-min`}
            type="number"
            inputMode="numeric"
            min={0}
            className="field num"
            placeholder="En az"
            value={filters.minPrice}
            onChange={(e) => set('minPrice', e.target.value)}
          />
          <label className="sr-only" htmlFor={`${idPrefix}-max`}>
            En çok
          </label>
          <input
            id={`${idPrefix}-max`}
            type="number"
            inputMode="numeric"
            min={0}
            className="field num"
            placeholder="En çok"
            value={filters.maxPrice}
            onChange={(e) => set('maxPrice', e.target.value)}
          />
        </div>
      </fieldset>

      {count > 0 && (
        <button
          type="button"
          className="btn btn-ghost btn-sm self-start"
          onClick={() => onChange({ ...DEFAULT_FILTERS, sort: filters.sort })}
        >
          Filtreleri temizle ({count})
        </button>
      )}
    </div>
  )
}
