import { Link } from 'react-router'

export function SectionHeading({
  title,
  description,
  link,
  id,
}: {
  title: string
  description?: string
  link?: { to: string; label: string }
  id?: string
}) {
  return (
    <div className="mb-8 grid grid-cols-1 items-end gap-4 md:mb-12 md:grid-cols-12">
      <h2 id={id} className="t-h2 md:col-span-7">
        {title}
      </h2>
      <div className="flex flex-col gap-3 md:col-span-5 md:items-end md:text-right">
        {description && <p className="max-w-[38ch] text-muted">{description}</p>}
        {link && (
          <Link to={link.to} viewTransition className="nav-link font-semibold">
            {link.label}
          </Link>
        )}
      </div>
    </div>
  )
}

export function EmptyState({
  title,
  text,
  action,
}: {
  title: string
  text: string
  action?: { to: string; label: string }
}) {
  return (
    <div className="flex flex-col items-center px-6 py-20 text-center">
      <div aria-hidden="true" className="relative mb-8 flex h-24 w-20 items-center justify-center">
        <span className="absolute inset-y-0 left-0 w-5 rounded-l-[14px] border-[6px] border-r-0 border-ink" />
        <span className="absolute inset-y-0 right-0 w-5 rounded-r-[14px] border-[6px] border-l-0 border-ink" />
      </div>
      <h2 className="t-h3 text-[1.6rem]">{title}</h2>
      <p className="mt-3 max-w-[40ch] text-muted">{text}</p>
      {action && (
        <Link to={action.to} viewTransition className="btn btn-ink mt-8">
          {action.label}
        </Link>
      )}
    </div>
  )
}
