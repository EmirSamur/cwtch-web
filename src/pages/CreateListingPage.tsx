import { useNavigate } from 'react-router'
import { ListingForm } from '../components/ListingForm'
import { useToast } from '../components/Toast'
import { listingStore } from '../services/listingStore'
import { useTitle } from '../hooks/useTitle'

/** EKLE: yeni ilan oluşturma sayfası */
export function CreateListingPage() {
  useTitle('İlan ver', 'CWTCH’te ücretsiz ilan ver: kategori seç, fotoğraf ekle, fiyatını yaz.')
  const navigate = useNavigate()
  const { notify } = useToast()

  return (
    <div className="wrap pt-10 md:pt-16">
      <header className="mb-10 grid grid-cols-1 gap-4 md:mb-14 md:grid-cols-12">
        <h1 className="t-h1 md:col-span-7">Ne satıyorsun?</h1>
        <p className="max-w-[40ch] text-muted md:col-span-4 md:col-start-9 md:self-end">
          Beş adımda ilanın hazır. Sağdaki önizleme sen yazdıkça güncellenir.
        </p>
      </header>
      <ListingForm
        submitLabel="İlanı yayınla"
        onSubmit={(input) => {
          try {
            const created = listingStore.create(input)
            notify('İlanın yayında')
            navigate(`/ilan/${created.id}`, { viewTransition: true })
          } catch (err) {
            notify((err as Error).message, 'error')
          }
        }}
      />
    </div>
  )
}
