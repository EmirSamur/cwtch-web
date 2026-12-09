import { Link, useNavigate, useParams } from 'react-router'
import { ListingForm } from '../components/ListingForm'
import { useToast } from '../components/Toast'
import { listingStore } from '../services/listingStore'
import { useListing } from '../hooks/useListings'
import { useTitle } from '../hooks/useTitle'
import { EmptyState } from '../components/SectionHeading'
import { NotFoundPage } from './NotFoundPage'

/** GÜNCELLE: mevcut ilanı düzenleme sayfası */
export function EditListingPage() {
  const { id } = useParams()
  const listing = useListing(id)
  const navigate = useNavigate()
  const { notify } = useToast()
  useTitle(listing ? `Düzenle: ${listing.title}` : 'İlan bulunamadı')

  if (!listing) return <NotFoundPage message="Düzenlemek istediğin ilan bulunamadı." />

  if (!listing.isMine) {
    return (
      <div className="wrap">
        <EmptyState
          title="Bu ilan sana ait değil"
          text="Sadece kendi verdiğin ilanları düzenleyebilirsin."
          action={{ to: `/ilan/${listing.id}`, label: 'İlana dön' }}
        />
      </div>
    )
  }

  return (
    <div className="wrap pt-10 md:pt-16">
      <header className="mb-10 grid grid-cols-1 gap-4 md:mb-14 md:grid-cols-12">
        <div className="md:col-span-8">
          <Link to={`/ilan/${listing.id}`} className="t-meta inline-link text-muted">
            İlana dön
          </Link>
          <h1 className="t-h1 mt-3">İlanı düzenle</h1>
        </div>
      </header>
      <ListingForm
        initial={listing}
        submitLabel="Değişiklikleri kaydet"
        onSubmit={(input) => {
          try {
            listingStore.update(listing.id, input)
            notify('Değişiklikler kaydedildi')
            navigate(`/ilan/${listing.id}`, { viewTransition: true })
          } catch (err) {
            notify((err as Error).message, 'error')
          }
        }}
      />
    </div>
  )
}
