import logoBlack from '../assets/brand/cwtch-horizontal-black.svg'
import logoWhite from '../assets/brand/cwtch-horizontal-white.svg'

/** Marka kılavuzuna göre logo dosyadan kullanılır; açık zeminde siyah, koyu zeminde beyaz. */
export function Logo({ tone = 'black', className = '' }: { tone?: 'black' | 'white'; className?: string }) {
  return (
    <img
      src={tone === 'black' ? logoBlack : logoWhite}
      alt="CWTCH"
      width={721}
      height={256}
      className={`h-auto ${className}`}
    />
  )
}
