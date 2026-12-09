import { useEffect } from 'react'

/** Her sayfanın kendine özel başlığı ve açıklaması olsun (SEO + sekme adı). */
export function useTitle(title: string, description?: string) {
  useEffect(() => {
    document.title = title ? `${title} · CWTCH` : 'CWTCH · Emlak, vasıta ve ikinci el ilanları'
    if (description) {
      document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    }
  }, [title, description])
}
