import { Link } from 'react-router'
import { useTitle } from '../hooks/useTitle'
import { Roll } from '../components/Arms'

/** 404: kollar açık, arası boş. Tutulacak bir şey yok. */
export function NotFoundPage({ message }: { message?: string }) {
  useTitle('Sayfa bulunamadı')
  return (
    <section className="wrap grid min-h-[70dvh] grid-cols-1 items-center gap-12 py-16 md:grid-cols-12">
      <div aria-hidden="true" className="flex justify-center md:col-span-5">
        <div className="relative h-[clamp(180px,28vw,340px)] w-[clamp(150px,22vw,270px)]">
          <span className="absolute inset-y-0 left-0 w-[24%] rounded-l-[28px] border-[clamp(14px,2.2vw,26px)] border-r-0 border-ink" />
          <span className="absolute inset-y-0 right-0 w-[24%] rounded-r-[28px] border-[clamp(14px,2.2vw,26px)] border-l-0 border-ink" />
          <span className="absolute inset-[38%] rounded-[10px] border-[2px] border-dashed border-ink/35" />
        </div>
      </div>
      <div className="md:col-span-6 md:col-start-7">
        <p className="num t-meta font-semibold text-muted">404</p>
        <h1 className="t-h1 mt-3">Burada tutulacak bir şey yok.</h1>
        <p className="mt-5 max-w-[40ch] text-[1.1rem] text-muted">
          {message ?? 'Aradığın sayfa taşınmış ya da hiç olmamış olabilir.'}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/ilanlar" viewTransition className="btn btn-ink">
            <Roll>İlanlara göz at</Roll>
          </Link>
          <Link to="/" viewTransition className="btn btn-ghost">
            Ana sayfa
          </Link>
        </div>
      </div>
    </section>
  )
}
