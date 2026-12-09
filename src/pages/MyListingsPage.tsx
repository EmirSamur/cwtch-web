import { useState } from 'react'
import { Link } from 'react-router'
import type { Listing } from '../interfaces'
import { useListings } from '../hooks/useListings'
import { useTitle } from '../hooks/useTitle'
import { listingStore } from '../services/listingStore'
import { formatDate, formatPrice } from '../utils/format'
import { ListingImage } from '../components/ListingImage'
import { ConfirmDialog } from '../components/ConfirmDialog'
import { EmptyState } from '../components/SectionHeading'
import { useToast } from '../components/Toast'
import { Roll } from '../components/Arms'

/** LİSTELE + GÜNCELLE + SİL: kullanıcının kendi ilanlarını yönettiği sayfa */
export function MyListingsPage() {
  useTitle('İlanlarım', 'Verdiğin ilanları buradan düzenleyebilir ya da kaldırabilirsin.')
  const mine = useListings()
    .filter((l) => l.isMine)
    .sort((a, b) => +new Date(b.updatedAt) - +new Date(a.updatedAt))
  const { notify } = useToast()
  const [toDelete, setToDelete] = useState<Listing | null>(null)
  const [resetOpen, setResetOpen] = useState(false)
  const total = mine.reduce((sum, l) => sum + l.price, 0)

  return (
    <div className="wrap pt-10 md:pt-16">
      <header className="grid grid-cols-1 items-end gap-6 border-b-[1.5px] border-ink pb-6 md:grid-cols-12">
        <div className="md:col-span-7">
          <h1 className="t-h1">İlanlarım</h1>
          <p className="mt-3 text-muted">
            <span className="num font-semibold text-ink">{mine.length}</span> aktif ilan
            {mine.length > 0 && (
              <>
                {' '}
                · toplam değer <span className="num font-semibold text-ink">{formatPrice(total)}</span>
              </>
            )}
          </p>
        </div>
        <div className="md:col-span-5 md:justify-self-end">
          <Link to="/ilan-ver" viewTransition className="btn btn-aqua">
            <span aria-hidden="true" className="text-lg leading-none">
              +
            </span>
            <Roll>Yeni ilan ver</Roll>
          </Link>
        </div>
      </header>

      {mine.length === 0 ? (
        <EmptyState
          title="Henüz ilanın yok"
          text="Kullanmadığın bir eşya, satmak istediğin bir araba ya da kiraya vereceğin bir ev mi var? İlk ilanını ver."
          action={{ to: '/ilan-ver', label: 'İlk ilanını ver' }}
        />
      ) : (
        <ul>
          {mine.map((l) => (
            <li
              key={l.id}
              className="grid grid-cols-[88px_1fr] gap-x-4 gap-y-3 border-b border-line py-5 md:grid-cols-[140px_1fr_auto_auto] md:items-center md:gap-x-8"
            >
              <Link to={`/ilan/${l.id}`} viewTransition className="row-span-2 block aspect-[4/3] overflow-hidden rounded-[10px] md:row-span-1">
                <ListingImage src={l.images[0]} alt="" category={l.category} coverSize="sm" />
              </Link>
              <div className="min-w-0">
                <p className="t-meta text-muted">
                  {l.subcategory} · {l.district}, {l.city}
                </p>
                <Link to={`/ilan/${l.id}`} viewTransition className="mt-1 block truncate text-[1.1rem] font-semibold hover:underline">
                  {l.title}
                </Link>
                <p className="t-meta mt-1 text-muted">
                  {l.updatedAt !== l.createdAt ? `Güncellendi: ${formatDate(l.updatedAt)}` : `Yayın: ${formatDate(l.createdAt)}`}
                </p>
              </div>
              <p className="num col-start-2 text-[1.15rem] font-[750] md:col-start-auto">{formatPrice(l.price)}</p>
              <div className="col-start-2 flex gap-2 md:col-start-auto">
                <Link to={`/ilan/${l.id}/duzenle`} viewTransition className="btn btn-ghost btn-sm">
                  Düzenle
                </Link>
                <button type="button" className="btn btn-danger btn-sm" onClick={() => setToDelete(l)}>
                  Sil
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-16 flex flex-col items-start gap-2 rounded-[14px] bg-[#ebe6dd] p-5 md:flex-row md:items-center md:justify-between">
        <p className="t-meta max-w-[60ch] text-muted">
          İlanlar ve favoriler bu tarayıcının hafızasında (LocalStorage) saklanır. Örnek verilere dönmek istersen
          sıfırlayabilirsin.
        </p>
        <button type="button" className="btn btn-ghost btn-sm" onClick={() => setResetOpen(true)}>
          Demo verisini sıfırla
        </button>
      </div>

      <ConfirmDialog
        open={toDelete !== null}
        title="İlan silinsin mi?"
        text={toDelete ? `“${toDelete.title}” ilanı kalıcı olarak silinecek. Bu işlem geri alınamaz.` : ''}
        confirmLabel="Evet, sil"
        onConfirm={() => {
          if (toDelete) {
            listingStore.remove(toDelete.id)
            notify('İlan silindi')
          }
          setToDelete(null)
        }}
        onCancel={() => setToDelete(null)}
      />
      <ConfirmDialog
        open={resetOpen}
        title="Demo verisi sıfırlansın mı?"
        text="Eklediğin, düzenlediğin ilanlar ve favorilerin silinir; örnek ilanlar geri gelir."
        confirmLabel="Sıfırla"
        onConfirm={() => {
          listingStore.reset()
          setResetOpen(false)
          notify('Örnek veriler geri yüklendi')
        }}
        onCancel={() => setResetOpen(false)}
      />
    </div>
  )
}
