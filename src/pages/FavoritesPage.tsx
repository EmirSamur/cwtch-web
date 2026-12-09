import { useFavorites, useListings } from '../hooks/useListings'
import { useTitle } from '../hooks/useTitle'
import { ListingCard } from '../components/ListingCard'
import { EmptyState } from '../components/SectionHeading'

export function FavoritesPage() {
  useTitle('Favoriler', 'Beğendiğin ilanlar burada.')
  const favorites = useFavorites()
  const listings = useListings()
  const items = favorites.map((id) => listings.find((l) => l.id === id)).filter((l) => l !== undefined)

  return (
    <div className="wrap pt-10 md:pt-16">
      <header className="border-b-[1.5px] border-ink pb-6">
        <h1 className="t-h1">Favoriler</h1>
        <p className="mt-3 text-muted">
          <span className="num font-semibold text-ink">{items.length}</span> ilanı sardın. Fikrin değişirse
          karttaki kareye tekrar dokun.
        </p>
      </header>
      {items.length === 0 ? (
        <EmptyState
          title="Kolların boş"
          text="Bir ilanı beğendiğinde kartın köşesindeki kareye dokun. Burada seni bekler."
          action={{ to: '/ilanlar', label: 'İlanlara göz at' }}
        />
      ) : (
        <div className="grid grid-cols-1 gap-x-12 gap-y-12 pt-10 xs:grid-cols-2 lg:grid-cols-4">
          {items.map((l) => (
            <ListingCard key={l.id} listing={l} />
          ))}
        </div>
      )}
    </div>
  )
}
