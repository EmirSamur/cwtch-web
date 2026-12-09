import { Link } from 'react-router'
import { CATEGORIES } from '../data/categories'
import { Logo } from './Logo'
import { Roll } from './Arms'

const YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="mt-28 bg-ink text-ground md:mt-44">
      <div className="wrap grid grid-cols-1 gap-12 pt-16 pb-10 md:grid-cols-12 md:pt-24">
        <div className="md:col-span-7">
          <p className="t-display max-w-[11ch] text-ground">Elindekini başkası sarsın.</p>
          <p className="mt-6 max-w-[42ch] text-[1.05rem] text-[#c9c4bb]">
            Kullanmadığın eşyayı, satmak istediğin arabayı ya da evi birkaç dakikada ilana çevir. Fotoğrafını
            ekle, fiyatını yaz, gerisini alıcı halleder.
          </p>
          <Link to="/ilan-ver" viewTransition className="btn btn-aqua mt-8 md:min-h-[56px] md:px-7 md:text-[1.05rem]">
            <Roll>Ücretsiz ilan ver</Roll>
          </Link>
        </div>

        <nav aria-label="Alt menü" className="grid grid-cols-2 gap-8 md:col-span-4 md:col-start-9 md:pt-4">
          <div>
            <h2 className="t-meta mb-4 font-semibold text-[#9d978d]">Kategoriler</h2>
            <ul className="flex flex-col gap-2.5">
              {CATEGORIES.map((c) => (
                <li key={c.id}>
                  <Link to={`/ilanlar?category=${c.id}`} className="hover:text-aqua">
                    {c.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/ilanlar" className="hover:text-aqua">
                  Tüm ilanlar
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="t-meta mb-4 font-semibold text-[#9d978d]">Hesabım</h2>
            <ul className="flex flex-col gap-2.5">
              <li>
                <Link to="/ilan-ver" className="hover:text-aqua">
                  İlan ver
                </Link>
              </li>
              <li>
                <Link to="/ilanlarim" className="hover:text-aqua">
                  İlanlarım
                </Link>
              </li>
              <li>
                <Link to="/favoriler" className="hover:text-aqua">
                  Favoriler
                </Link>
              </li>
            </ul>
          </div>
        </nav>
      </div>

      <div className="wrap">
        <Logo tone="white" className="w-full opacity-95" />
      </div>

      <div className="wrap flex flex-col gap-2 border-t border-white/15 py-6 text-[0.85rem] text-[#a8a297] md:flex-row md:justify-between">
        <p>© {YEAR} CWTCH. Bu site bir demo projedir; ilanlar ve satıcılar kurgusaldır.</p>
        <p>
          Tasarım ve geliştirme: Emir Samur · Fotoğraflar:{' '}
          <a href="https://unsplash.com" className="underline underline-offset-2 hover:text-aqua">
            Unsplash
          </a>
        </p>
      </div>
    </footer>
  )
}
