import { useState } from 'react'
import type { CategoryId } from '../interfaces'
import { getCategory } from '../data/categories'

/**
 * Fotoğraf yoksa ya da açılamazsa gösterilen kapak:
 * logonun kolları arasında, ilanın kategorisi.
 */
export function Cover({ category, size = 'md' }: { category: CategoryId; size?: 'sm' | 'md' | 'lg' }) {
  const name = getCategory(category)?.name ?? ''
  const box = size === 'lg' ? 'h-24 w-20' : size === 'sm' ? 'h-9 w-8' : 'h-14 w-12'
  const sq = size === 'lg' ? 'size-7' : size === 'sm' ? 'size-2.5' : 'size-4'
  const border = size === 'sm' ? 'border-[3px] w-2.5' : 'border-[5px] w-4'
  return (
    <div className="cover flex size-full flex-col items-center justify-center gap-3 bg-[#ebe6dd]">
      <div aria-hidden="true" className={`relative flex items-center justify-center ${box}`}>
        <span className={`absolute inset-y-0 left-0 rounded-l-[10px] border-r-0 border-ink ${border}`} />
        <span className={`absolute inset-y-0 right-0 rounded-r-[10px] border-l-0 border-ink ${border}`} />
        <span className={`rounded-[4px] bg-ink/85 ${sq}`} />
      </div>
      {size !== 'sm' && <span className="t-meta font-semibold text-muted">{name}</span>}
    </div>
  )
}

interface Props {
  src?: string
  alt: string
  category: CategoryId
  className?: string
  eager?: boolean
  sizes?: string
  coverSize?: 'sm' | 'md' | 'lg'
}

export function ListingImage({ src, alt, category, className = '', eager, coverSize }: Props) {
  const [failed, setFailed] = useState(false)
  if (!src || failed) return <Cover category={category} size={coverSize} />
  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={eager ? 'high' : undefined}
      onError={() => setFailed(true)}
      className={`size-full object-cover ${className}`}
    />
  )
}
