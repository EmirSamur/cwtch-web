import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { useListing, useListings } from '../hooks/useListings'
import { useTitle } from '../hooks/useTitle'
import { listingStore } from '../services/listingStore'
import { getCategory } from '../data/categories'
import { formatDate, formatNumber, formatPrice } from '../utils/format'
import { ListingImage } from '../components/ListingImage'
import { ListingCard } from '../components/ListingCard'
import { FavoriteButton } from '../components/FavoriteButton'
import { ConfirmDialog } from '../components/ConfirmDialog'
import { SectionHeading } from '../components/SectionHeading'
import { useToast } from '../components/Toast'
import { Roll } from '../components/Arms'
import { NotFoundPage } from './NotFoundPage'

export function ListingDetailPage() {
  const { id } = useParams()
  const listing = useListing(id)
  const all = useListings()
  const navigate = useNavigate()
  const { notify } = useToast()
  const [active, setActive] = useState(0)
  const [showPhone, setShowPhone] = useState(false)
  const [confirmOpen, setConfirmOpen] = useState(false)

  useTitle(
    listing ? listing.title : 'İlan bulunamadı',
    listing ? `${formatPrice(listing.price)} · ${listing.district}, ${listing.city}. ${listing.description.slice(0, 120)}` : undefined,
  )

  if (!listing) return <NotFoundPage message="Bu ilan kaldırılmış ya da hiç var olmamış olabilir." />

  const category = getCategory(listing.category)
  const images = listing.images.length ? listing.images : ['']
  const current = Math.min(active, images.length - 1)
  const similar = all.filter((l) => l.category === listing.category && l.id !== listing.id).slice(0, 4)

  const go = (dir: 1 | -1) => setActive((i) => (i + dir + images.length) % images.length)

  const onDelete = () => {
    listingStore.remove(listing.id)
    setConfirmOpen(false)
    notify('İlan silindi')
    navigate('/ilanlarim', { viewTransition: true })
  }

  const rows = (category?.fields ?? [])
    .map((f) => {
      const v = listing.attributes[f.key]
      if (!v) return null
      const value = f.type === 'number' && !f.raw ? formatNumber(v) : v
      return { label: f.label, value: f.unit ? `${value} ${f.unit}` : value }
    })
    .filter(Boolean) as { label: string; value: string }[]

  return (
    <article className="wrap pt-8 md:pt-12">
      <nav aria-label="Konum" className="t-meta mb-6 text-muted">
        <Link to="/" className="hover:text-ink">
          Ana sayfa
        </Link>
        <span aria-hidden="true"> / </span>
        <Link to={`/ilanlar?category=${listing.category}`} className="hover:text-ink">
          {category?.name}
        </Link>
        <span aria-hidden="true"> / </span>
        <Link
          to={`/ilanlar?category=${listing.category}&subcategory=${encodeURIComponent(listing.subcategory)}`}
          className="hover:text-ink"
        >
          {listing.subcategory}
        </Link>
      </nav>

      <div className="grid grid-cols-1 gap-x-[var(--gutter)] gap-y-10 lg:grid-cols-12">
        {/* --------- Galeri --------- */}
        <div className="lg:col-span-7">
          <div
            className="relative aspect-[4/3] overflow-hidden rounded-[14px] bg-[#ebe6dd]"
            style={{ viewTransitionName: `photo-${listing.id}` }}
          >
            <ListingImage
              key={images[current]}
              src={images[current]}
              alt={`${listing.title}, fotoğraf ${current + 1}`}
              category={listing.category}
              coverSize="lg"
              eager
            />
            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="Önceki fotoğraf"
                  className="absolute top-1/2 left-3 flex size-11 -translate-y-1/2 items-center justify-center rounded-[12px] bg-ground/90 text-xl font-semibold transition-[translate] duration-200 hover:-translate-x-0.5"
                >
                  ‹
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label="Sonraki fotoğraf"
                  className="absolute top-1/2 right-3 flex size-11 -translate-y-1/2 items-center justify-center rounded-[12px] bg-ground/90 text-xl font-semibold transition-[translate] duration-200 hover:translate-x-0.5"
                >
                  ›
                </button>
                <span className="t-meta num absolute bottom-3 left-3 rounded-[8px] bg-ink/80 px-2 py-1 font-semibold text-ground">
                  {current + 1} / {images.length}
                </span>
              </>
            )}
          </div>
          {images.length > 1 && (
            <ul className="no-scrollbar mt-2 flex gap-2 overflow-x-auto p-1.5" aria-label="Fotoğraflar">
              {images.map((src, i) => (
                <li key={src + i} className="shrink-0">
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    aria-label={`${i + 1}. fotoğrafı göster`}
                    aria-current={i === current}
                    className={`block h-16 w-24 overflow-hidden rounded-[10px] ring-offset-2 ring-offset-ground transition-[opacity] duration-200 ${
                      i === current ? 'ring-[2.5px] ring-ink' : 'opacity-60 hover:opacity-100'
                    }`}
                  >
                    <ListingImage src={src} alt="" category={listing.category} coverSize="sm" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* --------- Fiyat ve satıcı --------- */}
        <aside className="lg:col-span-5 lg:col-start-8">
          <div className="lg:sticky lg:top-[100px]">
            <p className="t-meta text-muted">
              {listing.subcategory} · {listing.district}, {listing.city}
            </p>
            <h1 className="t-h1 mt-3 text-[clamp(1.9rem,3.4vw,3rem)]">{listing.title}</h1>
            <p className="num mt-5 inline-block rounded-[12px] bg-aqua px-4 py-2 text-[1.9rem] font-[800] tracking-[-0.03em]">
              {formatPrice(listing.price)}
            </p>
            <p className="t-meta mt-4 text-muted">
              İlan tarihi: {formatDate(listing.createdAt)}
              {listing.updatedAt !== listing.createdAt && ` · Güncellendi: ${formatDate(listing.updatedAt)}`}
            </p>

            <div className="mt-8 rounded-[14px] border-[1.5px] border-line bg-paper p-5">
              <p className="t-meta text-muted">Satıcı</p>
              <p className="mt-1 text-[1.15rem] font-semibold">{listing.seller.name}</p>
              <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                {showPhone ? (
                  <a href={`tel:${listing.seller.phone.replace(/\s/g, '')}`} className="btn btn-ink num flex-1">
                    {listing.seller.phone}
                  </a>
                ) : (
                  <button type="button" className="btn btn-ink flex-1" onClick={() => setShowPhone(true)}>
                    <Roll>Telefonu göster</Roll>
                  </button>
                )}
                <FavoriteButton id={listing.id} title={listing.title} variant="inline" />
              </div>
            </div>

            {listing.isMine && (
              <div className="mt-4 flex flex-col gap-3 rounded-[14px] bg-ink p-5 text-ground">
                <p className="font-semibold">Bu ilan senin.</p>
                <div className="flex gap-2">
                  <Link to={`/ilan/${listing.id}/duzenle`} viewTransition className="btn btn-aqua flex-1">
                    <Roll>Düzenle</Roll>
                  </Link>
                  <button
                    type="button"
                    className="btn flex-1 text-[#ffb4ab] shadow-[inset_0_0_0_1.5px_currentColor] hover:bg-[#ffb4ab] hover:text-ink"
                    onClick={() => setConfirmOpen(true)}
                  >
                    Sil
                  </button>
                </div>
              </div>
            )}
          </div>
        </aside>

        {/* --------- Özellikler ve açıklama --------- */}
        <div className="lg:col-span-7">
          {rows.length > 0 && (
            <section aria-labelledby="ozellikler" className="border-t-[1.5px] border-ink pt-6">
              <h2 id="ozellikler" className="t-h3">
                Özellikler
              </h2>
              <dl className="mt-4 grid grid-cols-1 sm:grid-cols-2 sm:gap-x-10">
                {[{ label: 'Kategori', value: `${category?.name}, ${listing.subcategory}` }, ...rows].map((r) => (
                  <div key={r.label} className="flex justify-between gap-4 border-b border-line py-3">
                    <dt className="text-muted">{r.label}</dt>
                    <dd className="num text-right font-semibold">{r.value}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}
          <section aria-labelledby="aciklama" className="mt-12 border-t-[1.5px] border-ink pt-6">
            <h2 id="aciklama" className="t-h3">
              Açıklama
            </h2>
            <p className="mt-4 max-w-[62ch] whitespace-pre-line text-[1.05rem]">{listing.description}</p>
          </section>
        </div>
      </div>

      {similar.length > 0 && (
        <section aria-labelledby="benzer" className="pt-28 md:pt-40">
          <SectionHeading
            id="benzer"
            title={`Benzer ${category?.name.toLocaleLowerCase('tr')} ilanları`}
            link={{ to: `/ilanlar?category=${listing.category}`, label: 'Tümünü gör' }}
          />
          <div className="grid grid-cols-1 gap-x-12 gap-y-12 xs:grid-cols-2 lg:grid-cols-4">
            {similar.map((l) => (
              <ListingCard key={l.id} listing={l} />
            ))}
          </div>
        </section>
      )}

      <ConfirmDialog
        open={confirmOpen}
        title="İlan silinsin mi?"
        text={`“${listing.title}” ilanı kalıcı olarak silinecek. Bu işlem geri alınamaz.`}
        confirmLabel="Evet, sil"
        onConfirm={onDelete}
        onCancel={() => setConfirmOpen(false)}
      />
    </article>
  )
}
