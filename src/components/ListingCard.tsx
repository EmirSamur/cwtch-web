import { Link, useViewTransitionState } from 'react-router'
import type { Listing } from '../interfaces'
import { formatPrice, timeAgo } from '../utils/format'
import { highlights } from '../utils/listing'
import { useInView } from '../hooks/useInView'
import { Arms } from './Arms'
import { FavoriteButton } from './FavoriteButton'
import { ListingImage } from './ListingImage'

export function ListingCard({
  listing,
  size = 'md',
  eager = false,
}: {
  listing: Listing
  size?: 'md' | 'lg'
  eager?: boolean
}) {
  const to = `/ilan/${listing.id}`
  // Sadece tıklanan kartın fotoğrafı detay sayfasındaki büyük fotoğrafa dönüşür
  const transitioning = useViewTransitionState(to)
  const { ref, seen } = useInView<HTMLElement>()
  const specs = highlights(listing)

  return (
    <article ref={ref} data-seen={seen} className="hug group relative">
      <Link to={to} viewTransition className="block rounded-[14px] focus-visible:outline-offset-[6px]">
        <div className="relative">
          <div
            className={`hug-media relative overflow-hidden rounded-[14px] bg-[#ebe6dd] ${
              size === 'lg' ? 'aspect-[4/3] md:aspect-[16/11]' : 'aspect-[4/3]'
            }`}
            style={transitioning ? { viewTransitionName: `photo-${listing.id}` } : undefined}
          >
            <ListingImage src={listing.images[0]} alt="" category={listing.category} eager={eager} />
            {listing.images.length > 1 && (
              <span className="t-meta num absolute bottom-3 left-3 rounded-[8px] bg-ink/80 px-2 py-1 font-semibold text-ground">
                {listing.images.length} fotoğraf
              </span>
            )}
          </div>
          <Arms />
        </div>

        <div className="mt-4 flex flex-col gap-1.5">
          <p className="t-meta flex items-center gap-2 text-muted">
            <span className="font-semibold text-ink">{listing.subcategory}</span>
            <span aria-hidden="true">·</span>
            <span>
              {listing.district}, {listing.city}
            </span>
          </p>
          <h3
            className={`font-semibold tracking-[-0.015em] text-ink ${
              size === 'lg' ? 't-h3 md:text-[1.6rem] md:leading-[1.1]' : 'text-[1.06rem] leading-snug'
            } line-clamp-2`}
          >
            {listing.title}
          </h3>
          <div className="mt-1 flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
            <p className="num text-[1.2rem] font-[750] tracking-[-0.02em]">{formatPrice(listing.price)}</p>
            <p className="t-meta num text-muted">
              {specs.join(' · ')}
              {specs.length > 0 && ' · '}
              {timeAgo(listing.createdAt)}
            </p>
          </div>
        </div>
      </Link>
      <div className="absolute top-3 right-3">
        <FavoriteButton id={listing.id} title={listing.title} />
      </div>
    </article>
  )
}
