import { useEffect, useRef, useState } from 'react'

/** Öğe ekrana bir kez girdiğinde true olur (dokunmatik ekranlarda kartın kollarını kapatmak için). */
export function useInView<T extends Element>(threshold = 0.6) {
  const ref = useRef<T>(null)
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || seen || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true)
          io.disconnect()
        }
      },
      { threshold },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [seen, threshold])

  return { ref, seen }
}
