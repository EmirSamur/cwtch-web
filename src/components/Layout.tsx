import { Outlet, ScrollRestoration } from 'react-router'
import { Header } from './Header'
import { Footer } from './Footer'

export function Layout() {
  return (
    <>
      <a
        href="#icerik"
        className="fixed top-3 left-3 z-[70] -translate-y-24 rounded-[10px] bg-ink px-4 py-3 font-semibold text-ground focus:translate-y-0"
      >
        İçeriğe geç
      </a>
      <Header />
      <main id="icerik" tabIndex={-1} className="outline-none">
        <Outlet />
      </main>
      <Footer />
      <ScrollRestoration />
    </>
  )
}
