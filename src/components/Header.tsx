import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation, useSearchParams } from 'react-router'
import { useFavorites, useListings } from '../hooks/useListings'
import { CATEGORIES } from '../data/categories'
import { Logo } from './Logo'
import { Roll } from './Arms'

export function Header() {
  const location = useLocation()
  // Menü, açıldığı sayfaya bağlı: başka sayfaya geçilince kendiliğinden kapanır
  const [openOn, setOpenOn] = useState<string | null>(null)
  const open = openOn === location.key
  const setOpen = (value: boolean | ((o: boolean) => boolean)) => {
    const next = typeof value === 'function' ? value(open) : value
    setOpenOn(next ? location.key : null)
  }
  const [params] = useSearchParams()
  const favorites = useFavorites()
  const mine = useListings().filter((l) => l.isMine).length
  const menuButton = useRef<HTMLButtonElement>(null)
  const dialog = useRef<HTMLDivElement>(null)

  // Menü açıkken: Escape ile kapanır, odak menü içinde kalır, sayfa kaymaz
  useEffect(() => {
    if (!open) return
    document.body.style.overflow = 'hidden'
    const first = dialog.current?.querySelector<HTMLElement>('a, button')
    first?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenOn(null)
        menuButton.current?.focus()
      }
      if (e.key === 'Tab' && dialog.current) {
        const items = [...dialog.current.querySelectorAll<HTMLElement>('a, button')]
        const firstEl = items[0]
        const lastEl = items[items.length - 1]
        if (e.shiftKey && document.activeElement === firstEl) {
          e.preventDefault()
          lastEl.focus()
        } else if (!e.shiftKey && document.activeElement === lastEl) {
          e.preventDefault()
          firstEl.focus()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const onListings = location.pathname === '/ilanlar'
  const activeCategory = onListings ? params.get('category') ?? '' : null

  const navItems = [
    { to: '/ilanlar', label: 'Tüm ilanlar', active: activeCategory === '' },
    ...CATEGORIES.map((c) => ({
      to: `/ilanlar?category=${c.id}`,
      label: c.name,
      active: activeCategory === c.id,
    })),
  ]

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ground/95 backdrop-blur-md">
      <div className="wrap flex h-[68px] items-center justify-between gap-6 md:h-[76px]">
        <Link to="/" viewTransition aria-label="CWTCH ana sayfa" className="shrink-0 rounded-[6px]">
          <Logo className="w-[112px] md:w-[128px]" />
        </Link>

        <nav aria-label="Kategoriler" className="hidden flex-1 lg:block">
          <ul className="flex items-center gap-7 text-[0.95rem] font-medium">
            {navItems.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  viewTransition
                  className="nav-link"
                  aria-current={item.active ? 'page' : undefined}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2 md:gap-5">
          <nav aria-label="Hesabım" className="hidden md:block">
            <ul className="flex items-center gap-5 text-[0.95rem] font-medium">
              <li>
                <NavLink to="/favoriler" viewTransition className="nav-link">
                  Favoriler <span className="num text-muted">({favorites.length})</span>
                </NavLink>
              </li>
              <li>
                <NavLink to="/ilanlarim" viewTransition className="nav-link">
                  İlanlarım <span className="num text-muted">({mine})</span>
                </NavLink>
              </li>
            </ul>
          </nav>
          <Link to="/ilan-ver" viewTransition className="btn btn-aqua btn-sm md:min-h-[46px] md:px-5">
            <span aria-hidden="true" className="text-lg leading-none">
              +
            </span>
            <Roll>İlan ver</Roll>
          </Link>
          <button
            ref={menuButton}
            type="button"
            className="btn btn-ghost btn-sm lg:hidden"
            aria-expanded={open}
            aria-controls="mobil-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? 'Kapat' : 'Menü'}
          </button>
        </div>
      </div>

      {open && (
        <div
          id="mobil-menu"
          ref={dialog}
          role="dialog"
          aria-modal="true"
          aria-label="Menü"
          className="fixed inset-x-0 top-[68px] bottom-0 z-50 overflow-y-auto bg-ground md:top-[76px] lg:hidden"
        >
          <nav aria-label="Mobil menü" className="wrap flex min-h-full flex-col justify-between pt-8 pb-10">
            <ul className="flex flex-col">
              {navItems.map((item, i) => (
                <li key={item.to} className="rise border-b border-line" style={{ animationDelay: `${i * 45}ms` }}>
                  <Link
                    to={item.to}
                    aria-current={item.active ? 'page' : undefined}
                    className="flex items-baseline justify-between py-4 text-[2rem] font-[750] tracking-[-0.035em]"
                  >
                    {item.label}
                    {item.active && <span className="size-3 rounded-[3px] bg-aqua" aria-hidden="true" />}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="mt-10 grid grid-cols-2 gap-3">
              <li>
                <Link to="/favoriler" className="btn btn-ghost w-full">
                  Favoriler <span className="num">({favorites.length})</span>
                </Link>
              </li>
              <li>
                <Link to="/ilanlarim" className="btn btn-ghost w-full">
                  İlanlarım <span className="num">({mine})</span>
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      )}
    </header>
  )
}
