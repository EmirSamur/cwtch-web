import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router'
import { useListings } from '../hooks/useListings'
import { useTitle } from '../hooks/useTitle'
import { CATEGORIES, CITIES } from '../data/categories'
import { ListingCard } from '../components/ListingCard'
import { ListingImage } from '../components/ListingImage'
import { SectionHeading } from '../components/SectionHeading'
import { Arms, Roll } from '../components/Arms'
import { formatNumber } from '../utils/format'

const QUICK_LINKS = [
  { label: 'Satılık daire', to: '/ilanlar?category=emlak&subcategory=Sat%C4%B1l%C4%B1k+daire' },
  { label: 'Kiralık daire', to: '/ilanlar?category=emlak&subcategory=Kiral%C4%B1k+daire' },
  { label: 'Otomobil', to: '/ilanlar?category=vasita&subcategory=Otomobil' },
  { label: 'Cep telefonu', to: '/ilanlar?category=ikinci-el&subcategory=Cep+telefonu' },
  { label: 'Van ilanları', to: '/ilanlar?city=Van' },
]

export function HomePage() {
  useTitle('', 'CWTCH ile ev, araba ve ikinci el eşya ilanlarına göz at, kendi ilanını birkaç dakikada ver.')
  const listings = useListings()
  const navigate = useNavigate()
  const [q, setQ] = useState('')
  const [city, setCity] = useState('')

  const newest = [...listings].sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt))
  const featured = newest.filter((l) => l.featured).slice(0, 5)
  const latest = newest.slice(0, 8)

  const onSearch = (e: FormEvent) => {
    e.preventDefault()
    const params = new URLSearchParams()
    if (q.trim()) params.set('q', q.trim())
    if (city) params.set('city', city)
    navigate(`/ilanlar${params.size ? `?${params}` : ''}`, { viewTransition: true })
  }

  return (
    <>
      {/* ---------------- HERO ---------------- */}
      <section aria-labelledby="hero-baslik" className="wrap pt-12 pb-20 md:pt-20 md:pb-32">
        <div className="grid grid-cols-1 gap-y-10 md:grid-cols-12">
          <div className="md:col-span-10 lg:col-span-9">
            <h1 id="hero-baslik" className="t-display">
              Ev, araba, eşya.
              <br />
              Ne arıyorsan burada.
            </h1>
            <p className="mt-6 max-w-[46ch] text-[1.1rem] text-muted md:text-[1.2rem]">
              Şu an <strong className="num font-semibold text-ink">{formatNumber(listings.length)} ilan</strong>{' '}
              yayında. Ara, beğendiğini favorine al, satıcıya doğrudan ulaş.
            </p>
          </div>

          {/* Logonun kolları arasında arama kutusu */}
          <form
            role="search"
            aria-label="İlan ara"
            onSubmit={onSearch}
            className="hero-arms relative mx-[34px] md:col-span-11 md:mx-[44px] lg:col-span-10"
          >
            <Arms />
            <div className="flex flex-col gap-2 rounded-[18px] bg-paper p-2 md:flex-row md:items-center md:gap-0 md:p-2.5">
              <label htmlFor="hero-q" className="sr-only">
                Ne arıyorsun?
              </label>
              <input
                id="hero-q"
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="3+1 daire, Golf, telefon…"
                className="min-h-[56px] flex-1 rounded-[12px] bg-transparent px-4 text-[1.1rem] outline-none placeholder:text-[#8a857d] focus-visible:bg-aqua-soft md:min-h-[64px] md:text-[1.25rem]"
              />
              <div className="hidden h-10 w-px bg-line md:block" aria-hidden="true" />
              <label htmlFor="hero-city" className="sr-only">
                Şehir
              </label>
              <select
                id="hero-city"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="field min-h-[52px] border-0 md:w-48 md:bg-transparent"
              >
                <option value="">Tüm Türkiye</option>
                {CITIES.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
              <button type="submit" className="btn btn-ink min-h-[56px] md:min-h-[64px] md:px-9 md:text-[1.05rem]">
                <Roll>Ara</Roll>
              </button>
            </div>
          </form>

          <nav aria-label="Hızlı aramalar" className="md:col-span-12">
            <ul className="flex flex-wrap gap-2">
              {QUICK_LINKS.map((l) => (
                <li key={l.label}>
                  <Link
                    to={l.to}
                    viewTransition
                    className="inline-flex min-h-[40px] items-center rounded-[12px] border-[1.5px] border-line px-3.5 text-[0.95rem] font-medium transition-colors duration-200 hover:border-ink hover:bg-ink hover:text-ground"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      {/* ---------------- KATEGORİLER (index list) ---------------- */}
      <section aria-labelledby="kategoriler" className="wrap">
        <h2 id="kategoriler" className="sr-only">
          Kategoriler
        </h2>
        <ul className="border-t-[1.5px] border-ink">
          {CATEGORIES.map((c) => {
            const items = listings.filter((l) => l.category === c.id)
            const preview = items.find((l) => l.images[0])
            return (
              <li key={c.id} className="border-b border-line">
                <Link
                  to={`/ilanlar?category=${c.id}`}
                  viewTransition
                  className="group relative grid grid-cols-[auto_1fr_auto] items-center gap-x-4 py-6 md:grid-cols-12 md:gap-x-[var(--gutter)] md:py-8"
                >
                  {/* telefonda küçük önizleme, masaüstünde hover ile büyük önizleme */}
                  <span className="size-14 overflow-hidden rounded-[10px] md:hidden">
                    {preview && <ListingImage src={preview.images[0]} alt="" category={c.id} coverSize="sm" />}
                  </span>
                  <span className="flex flex-col md:col-span-6 md:flex-row md:items-baseline md:gap-5">
                    <span className="text-[2rem] leading-none font-[800] tracking-[-0.04em] transition-[translate] duration-500 ease-[var(--ease-hug)] group-hover:translate-x-3 md:text-[clamp(3rem,6vw,5.5rem)]">
                      {c.name}
                    </span>
                    <span className="t-meta mt-1 text-muted md:mt-0 md:text-[0.95rem]">{c.tagline}</span>
                  </span>
                  <span className="t-meta hidden text-muted md:col-span-2 md:col-start-9 md:block">
                    {c.subcategories.length} alt kategori
                  </span>
                  <span className="num text-right font-semibold md:col-span-2 md:col-start-11">
                    {items.length} ilan
                  </span>
                  {preview && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-1/2 left-[44%] hidden h-[150px] w-[200px] -translate-y-1/2 scale-90 overflow-hidden rounded-[14px] opacity-0 transition-[opacity,scale] duration-300 ease-[var(--ease-hug)] group-hover:scale-100 group-hover:opacity-100 md:block"
                    >
                      <ListingImage src={preview.images[0]} alt="" category={c.id} />
                    </span>
                  )}
                </Link>
              </li>
            )
          })}
        </ul>
      </section>

      {/* ---------------- VİTRİN ---------------- */}
      {featured.length > 0 && (
        <section aria-labelledby="vitrin" className="wrap pt-28 md:pt-44">
          <SectionHeading
            id="vitrin"
            title="Vitrin"
            description="Fotoğrafı bol, bilgisi eksiksiz, satıcısı hızlı dönen ilanlar."
            link={{ to: '/ilanlar', label: 'Tüm ilanlar' }}
          />
          <div className="grid grid-cols-1 gap-x-12 gap-y-14 md:grid-cols-12 md:gap-x-[clamp(32px,4vw,64px)]">
            {featured.map((l, i) => (
              <div
                key={l.id}
                className={
                  i === 0
                    ? 'md:col-span-7'
                    : i === 1
                      ? 'md:col-span-5 md:mt-32'
                      : 'md:col-span-4'
                }
              >
                <ListingCard listing={l} size={i === 0 ? 'lg' : 'md'} />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ---------------- EN YENİ ---------------- */}
      <section aria-labelledby="en-yeni" className="wrap pt-28 md:pt-40">
        <SectionHeading
          id="en-yeni"
          title="Yeni eklenenler"
          link={{ to: '/ilanlar?sort=newest', label: 'Hepsini gör' }}
        />
        <div className="grid grid-cols-1 gap-x-12 gap-y-12 xs:grid-cols-2 lg:grid-cols-4">
          {latest.map((l) => (
            <ListingCard key={l.id} listing={l} />
          ))}
        </div>
      </section>
    </>
  )
}
