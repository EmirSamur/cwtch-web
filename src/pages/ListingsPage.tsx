import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import type { ListingFilters, SortKey } from '../interfaces'
import { useListings } from '../hooks/useListings'
import { useTitle } from '../hooks/useTitle'
import { getCategory } from '../data/categories'
import { applyFilters, activeFilterCount, filtersFromParams, filtersToParams, SORT_OPTIONS } from '../utils/filter'
import { formatPrice, timeAgo } from '../utils/format'
import { FilterPanel } from '../components/FilterPanel'
import { ListingCard } from '../components/ListingCard'
import { highlights } from '../utils/listing'
import { ListingImage } from '../components/ListingImage'
import { EmptyState } from '../components/SectionHeading'

type View = 'grid' | 'list'

export function ListingsPage() {
  const [params, setParams] = useSearchParams()
  const filters = useMemo(() => filtersFromParams(params), [params])
  const listings = useListings()
  const results = useMemo(() => applyFilters(listings, filters), [listings, filters])
  const [view, setView] = useState<View>(() => (localStorage.getItem('cwtch.view') as View) || 'grid')
  const [panelOpen, setPanelOpen] = useState(false)
  const panelRef = useRef<HTMLDivElement>(null)

  const category = filters.category ? getCategory(filters.category) : undefined
  const heading = filters.subcategory || category?.name || 'Tüm ilanlar'
  useTitle(
    `${heading}${filters.city ? `, ${filters.city}` : ''}`,
    `${heading} ilanları: ${results.length} sonuç. CWTCH'te ara, filtrele, satıcıya doğrudan ulaş.`,
  )

  const update = (next: ListingFilters) => setParams(filtersToParams(next), { replace: true })

  const changeView = (v: View) => {
    setView(v)
    localStorage.setItem('cwtch.view', v)
  }

  useEffect(() => {
    if (!panelOpen) return
    document.body.style.overflow = 'hidden'
    panelRef.current?.querySelector<HTMLElement>('input, button')?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setPanelOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [panelOpen])

  const count = activeFilterCount(filters)

  return (
    <div className="wrap pt-10 md:pt-16">
      {/* Başlık satırı */}
      <div className="grid grid-cols-1 items-end gap-6 border-b-[1.5px] border-ink pb-6 md:grid-cols-12">
        <div className="md:col-span-7">
          <nav aria-label="Konum" className="t-meta mb-3 text-muted">
            <Link to="/" className="hover:text-ink">
              Ana sayfa
            </Link>
            <span aria-hidden="true"> / </span>
            {category ? (
              <Link to={`/ilanlar?category=${category.id}`} className="hover:text-ink">
                {category.name}
              </Link>
            ) : (
              <span>İlanlar</span>
            )}
            {filters.subcategory && (
              <>
                <span aria-hidden="true"> / </span>
                <span>{filters.subcategory}</span>
              </>
            )}
          </nav>
          <h1 className="t-h1">{heading}</h1>
          <p className="mt-3 text-muted" aria-live="polite">
            <span className="num font-semibold text-ink">{results.length}</span> ilan
            {filters.city && ` · ${filters.city}`}
            {filters.q && ` · “${filters.q}”`}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 md:col-span-5 md:justify-end">
          <button
            type="button"
            className="btn btn-ghost btn-sm lg:hidden"
            onClick={() => setPanelOpen(true)}
            aria-expanded={panelOpen}
            aria-controls="filtre-panel"
          >
            Filtrele{count > 0 && <span className="num"> ({count})</span>}
          </button>
          <label htmlFor="sort" className="sr-only">
            Sırala
          </label>
          <select
            id="sort"
            className="field min-h-[40px] w-auto py-1.5 text-[0.95rem]"
            value={filters.sort}
            onChange={(e) => update({ ...filters, sort: e.target.value as SortKey })}
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          <div role="group" aria-label="Görünüm" className="hidden rounded-[12px] bg-[#ebe6dd] p-1 sm:flex">
            {(['grid', 'list'] as View[]).map((v) => (
              <button
                key={v}
                type="button"
                aria-pressed={view === v}
                onClick={() => changeView(v)}
                className={`min-h-[34px] rounded-[9px] px-3 text-[0.9rem] font-semibold transition-colors duration-200 ${
                  view === v ? 'bg-ink text-ground' : 'hover:bg-ground'
                }`}
              >
                {v === 'grid' ? 'Izgara' : 'Liste'}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-x-[var(--gutter)] pt-8 lg:grid-cols-12 lg:pt-10">
        {/* Masaüstü filtre kolonu */}
        <aside aria-label="Filtreler" className="hidden lg:col-span-3 lg:block">
          <div className="sticky top-[100px] pr-4">
            <FilterPanel filters={filters} onChange={update} idPrefix="d" />
          </div>
        </aside>

        <section aria-label="Sonuçlar" className="lg:col-span-9">
          {results.length === 0 ? (
            <EmptyState
              title="Bu aramayla eşleşen ilan yok"
              text="Filtreleri gevşetmeyi ya da farklı bir kelimeyle aramayı dene. Aradığını bulamıyorsan ilk ilanı sen ver."
              action={{ to: '/ilan-ver', label: 'İlan ver' }}
            />
          ) : view === 'grid' ? (
            <div className="grid grid-cols-1 gap-x-12 gap-y-12 xs:grid-cols-2 xl:grid-cols-3">
              {results.map((l, i) => (
                <ListingCard key={l.id} listing={l} eager={i < 3} />
              ))}
            </div>
          ) : (
            <ul className="border-t border-line">
              {results.map((l) => (
                <li key={l.id} className="border-b border-line">
                  <Link
                    to={`/ilan/${l.id}`}
                    viewTransition
                    className="group grid grid-cols-[96px_1fr] items-center gap-4 py-4 md:grid-cols-[160px_1fr_auto] md:gap-6"
                  >
                    <span className="aspect-[4/3] overflow-hidden rounded-[10px]">
                      <ListingImage src={l.images[0]} alt="" category={l.category} coverSize="sm" />
                    </span>
                    <span className="min-w-0">
                      <span className="t-meta block text-muted">
                        {l.subcategory} · {l.district}, {l.city}
                      </span>
                      <span className="mt-1 block truncate text-[1.1rem] font-semibold transition-[translate] duration-300 ease-[var(--ease-hug)] group-hover:translate-x-1.5">
                        {l.title}
                      </span>
                      <span className="t-meta num mt-1 block text-muted">
                        {[...highlights(l), timeAgo(l.createdAt)].join(' · ')}
                      </span>
                      <span className="num mt-1 block font-[750] md:hidden">{formatPrice(l.price)}</span>
                    </span>
                    <span className="num hidden text-[1.25rem] font-[750] tracking-[-0.02em] md:block">
                      {formatPrice(l.price)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      {/* Mobil filtre paneli */}
      {panelOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Filtreleri kapat"
            className="absolute inset-0 bg-ink/40"
            onClick={() => setPanelOpen(false)}
          />
          <div
            id="filtre-panel"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Filtreler"
            className="rise absolute inset-x-0 bottom-0 max-h-[88dvh] overflow-y-auto rounded-t-[20px] bg-ground px-5 pt-6 pb-8"
          >
            <div className="mb-6 flex items-center justify-between">
              <h2 className="t-h3">Filtreler</h2>
              <button type="button" className="btn btn-ink btn-sm" onClick={() => setPanelOpen(false)}>
                {results.length} ilanı göster
              </button>
            </div>
            <FilterPanel filters={filters} onChange={update} idPrefix="m" />
          </div>
        </div>
      )}
    </div>
  )
}
