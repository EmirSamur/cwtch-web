import { useFavorites } from '../hooks/useListings'
import { listingStore } from '../services/listingStore'
import { useToast } from './Toast'

/**
 * Favori butonu: logonun kendisi. İki kol + ortada kare.
 * Favoriye eklenince kollar ilanı sarar ve kare aqua ile dolar.
 */
export function FavoriteButton({
  id,
  title,
  variant = 'floating',
}: {
  id: string
  title: string
  variant?: 'floating' | 'inline'
}) {
  const favorites = useFavorites()
  const { notify } = useToast()
  const active = favorites.includes(id)

  const toggle = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    try {
      const now = listingStore.toggleFavorite(id)
      notify(now ? 'Favorilere eklendi' : 'Favorilerden çıkarıldı', 'info')
    } catch (err) {
      notify((err as Error).message, 'error')
    }
  }

  const label = active ? `${title} ilanını favorilerden çıkar` : `${title} ilanını favorilere ekle`

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={active}
      aria-label={label}
      title={active ? 'Favorilerden çıkar' : 'Favorilere ekle'}
      className={`fav group inline-flex items-center justify-center gap-2 ${
        variant === 'floating'
          ? 'size-11 rounded-[12px] bg-ground/92 backdrop-blur-sm hover:bg-ground'
          : 'btn btn-ghost'
      }`}
    >
      <span aria-hidden="true" className="relative flex h-5 w-[18px] items-center justify-center">
        <span className="fav-arm fav-arm-l absolute inset-y-0 left-0 w-[5px] rounded-l-[4px] border-[2.5px] border-r-0 border-ink" />
        <span className="fav-arm fav-arm-r absolute inset-y-0 right-0 w-[5px] rounded-r-[4px] border-[2.5px] border-l-0 border-ink" />
        <span className="fav-square size-[7px] rounded-[2px] bg-transparent ring-[1.5px] ring-ink" />
      </span>
      {variant === 'inline' && <span>{active ? 'Favorilerde' : 'Favorilere ekle'}</span>}
    </button>
  )
}
