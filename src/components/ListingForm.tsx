import { useRef, useState, type FormEvent, type ReactNode } from 'react'
import type { CategoryId, Listing, ListingInput } from '../interfaces'
import { CATEGORIES, CITIES, getCategory } from '../data/categories'
import { formatPrice } from '../utils/format'
import { ImageUploader } from './ImageUploader'
import { ListingImage } from './ListingImage'
import { Arms, Roll } from './Arms'
import { useToast } from './Toast'
import { listingStore } from '../services/listingStore'

type Errors = Partial<Record<string, string>>

interface Props {
  initial?: Listing
  submitLabel: string
  onSubmit: (input: ListingInput) => void
}

const emptyInput = (): ListingInput => {
  const last = listingStore.getLastSeller()
  return {
    title: '',
    category: 'emlak',
    subcategory: '',
    price: 0,
    city: '',
    district: '',
    description: '',
    images: [],
    attributes: {},
    seller: { name: last?.name ?? '', phone: last?.phone ?? '' },
  }
}

/** Formun doğrulama kuralları. Hata varsa alan adı → mesaj döner. */
const validate = (v: ListingInput): Errors => {
  const e: Errors = {}
  const title = v.title.trim()
  if (title.length < 10) e.title = 'Başlık en az 10 karakter olmalı'
  else if (title.length > 90) e.title = 'Başlık en fazla 90 karakter olabilir'
  if (!v.subcategory) e.subcategory = 'Alt kategori seç'
  if (!v.price || v.price <= 0) e.price = 'Geçerli bir fiyat gir'
  else if (v.price > 1_000_000_000) e.price = 'Fiyat çok yüksek görünüyor'
  if (!v.city) e.city = 'Şehir seç'
  if (v.district.trim().length < 2) e.district = 'İlçe ya da semt yaz'
  if (v.description.trim().length < 30) e.description = 'Açıklama en az 30 karakter olmalı'
  getCategory(v.category)?.fields.forEach((f) => {
    const val = (v.attributes[f.key] ?? '').trim()
    if (f.required && !val) e[`attr.${f.key}`] = `${f.label} gerekli`
    if (val && f.type === 'number' && (!/^\d+$/.test(val) || Number(val) < 0)) {
      e[`attr.${f.key}`] = `${f.label} sadece rakam olmalı`
    }
  })
  if (v.seller.name.trim().length < 3) e['seller.name'] = 'Adını yaz'
  if (v.seller.phone.replace(/\D/g, '').length < 10) e['seller.phone'] = 'Telefon numarası en az 10 haneli olmalı'
  return e
}

function Step({ n, title, hint, children }: { n: number; title: string; hint?: string; children: ReactNode }) {
  return (
    <fieldset className="border-t-[1.5px] border-ink pt-6 pb-12">
      <legend className="float-left mb-6 flex w-full items-baseline gap-3">
        <span className="num t-meta flex size-7 items-center justify-center rounded-[8px] bg-ink font-semibold text-ground">
          {n}
        </span>
        <span className="t-h3 text-[1.4rem]">{title}</span>
        {hint && <span className="t-meta ml-auto text-muted">{hint}</span>}
      </legend>
      <div className="clear-both grid grid-cols-1 gap-5 sm:grid-cols-2">{children}</div>
    </fieldset>
  )
}

function Field({
  id,
  label,
  error,
  children,
  wide,
  help,
}: {
  id: string
  label: string
  error?: string
  children: ReactNode
  wide?: boolean
  help?: string
}) {
  return (
    <div className={wide ? 'sm:col-span-2' : undefined}>
      <label htmlFor={id} className="mb-2 block text-[0.92rem] font-semibold">
        {label}
      </label>
      {children}
      {help && !error && <p className="t-meta mt-1.5 text-muted">{help}</p>}
      {error && (
        <p id={`${id}-error`} className="t-meta mt-1.5 font-semibold text-danger">
          {error}
        </p>
      )}
    </div>
  )
}

export function ListingForm({ initial, submitLabel, onSubmit }: Props) {
  const { notify } = useToast()
  const [values, setValues] = useState<ListingInput>(() =>
    initial
      ? {
          title: initial.title,
          category: initial.category,
          subcategory: initial.subcategory,
          price: initial.price,
          city: initial.city,
          district: initial.district,
          description: initial.description,
          images: initial.images,
          attributes: initial.attributes,
          seller: initial.seller,
        }
      : emptyInput(),
  )
  const [errors, setErrors] = useState<Errors>({})
  const [submitted, setSubmitted] = useState(false)
  const formRef = useRef<HTMLFormElement>(null)
  const category = getCategory(values.category)!

  const set = <K extends keyof ListingInput>(key: K, value: ListingInput[K]) => {
    const next = { ...values, [key]: value }
    setValues(next)
    if (submitted) setErrors(validate(next))
  }

  const setAttr = (key: string, value: string) => set('attributes', { ...values.attributes, [key]: value })

  const changeCategory = (id: CategoryId) => {
    const next = { ...values, category: id, subcategory: '', attributes: {} }
    setValues(next)
    if (submitted) setErrors(validate(next))
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    const found = validate(values)
    setErrors(found)
    const keys = Object.keys(found)
    if (keys.length) {
      notify(`${keys.length} alanı kontrol et`, 'error')
      // İlk hatalı alana odaklan
      const first = keys[0].replace('attr.', 'attr-').replace('seller.', 'seller-')
      formRef.current?.querySelector<HTMLElement>(`#${first}`)?.focus()
      return
    }
    listingStore.setLastSeller(values.seller)
    onSubmit({
      ...values,
      title: values.title.trim(),
      district: values.district.trim(),
      description: values.description.trim(),
    })
  }

  const err = (key: string) =>
    errors[key] ? { 'aria-invalid': true as const, 'aria-describedby': `${key.replace('.', '-')}-error` } : {}

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="grid grid-cols-1 gap-x-[var(--gutter)] lg:grid-cols-12">
      <div className="lg:col-span-7">
        <Step n={1} title="Kategori">
          <div className="sm:col-span-2">
            <fieldset>
              <legend className="sr-only">Kategori seç</legend>
              <div className="grid grid-cols-3 gap-2">
                {CATEGORIES.map((c) => {
                  const checked = values.category === c.id
                  return (
                    <label
                      key={c.id}
                      className={`flex min-h-[84px] cursor-pointer flex-col justify-between rounded-[14px] border-[1.5px] p-3.5 transition-colors duration-200 has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink ${
                        checked ? 'border-ink bg-ink text-ground' : 'border-line bg-paper hover:border-ink'
                      }`}
                    >
                      <input
                        type="radio"
                        name="category"
                        value={c.id}
                        checked={checked}
                        onChange={() => changeCategory(c.id)}
                        className="sr-only"
                      />
                      <span
                        aria-hidden="true"
                        className={`size-3 rounded-[3px] ${checked ? 'bg-aqua' : 'ring-[1.5px] ring-ink/40'}`}
                      />
                      <span className="text-[1.05rem] font-[750] tracking-[-0.02em] sm:text-[1.2rem]">{c.name}</span>
                    </label>
                  )
                })}
              </div>
            </fieldset>
          </div>
          <Field id="subcategory" label="Alt kategori" error={errors.subcategory} wide>
            <select
              id="subcategory"
              className="field"
              value={values.subcategory}
              onChange={(e) => set('subcategory', e.target.value)}
              {...err('subcategory')}
            >
              <option value="">Seç</option>
              {category.subcategories.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </Field>
        </Step>

        <Step n={2} title="İlan bilgileri">
          <Field
            id="title"
            label="Başlık"
            error={errors.title}
            wide
            help={`${values.title.trim().length}/90 · Alıcının ilk göreceği cümle. Öne çıkan özelliği yaz.`}
          >
            <input
              id="title"
              className="field"
              maxLength={90}
              value={values.title}
              onChange={(e) => set('title', e.target.value)}
              placeholder="Örneğin: Göl manzaralı, site içinde 3+1 daire"
              {...err('title')}
            />
          </Field>
          <Field id="price" label="Fiyat (TL)" error={errors.price}>
            <input
              id="price"
              type="number"
              inputMode="numeric"
              min={0}
              className="field num"
              value={values.price || ''}
              onChange={(e) => set('price', Number(e.target.value))}
              placeholder="0"
              {...err('price')}
            />
          </Field>
          <Field id="city" label="Şehir" error={errors.city}>
            <select id="city" className="field" value={values.city} onChange={(e) => set('city', e.target.value)} {...err('city')}>
              <option value="">Seç</option>
              {CITIES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </Field>
          <Field id="district" label="İlçe / semt" error={errors.district} wide>
            <input
              id="district"
              className="field"
              value={values.district}
              onChange={(e) => set('district', e.target.value)}
              placeholder="Örneğin: İpekyolu"
              {...err('district')}
            />
          </Field>
          <Field
            id="description"
            label="Açıklama"
            error={errors.description}
            wide
            help="Durumu, eksikleri ve neden sattığını dürüstçe yaz. Güven veren ilan daha hızlı satılır."
          >
            <textarea
              id="description"
              className="field"
              value={values.description}
              onChange={(e) => set('description', e.target.value)}
              {...err('description')}
            />
          </Field>
        </Step>

        <Step n={3} title={`${category.name} özellikleri`}>
          {category.fields.map((f) => {
            const key = `attr.${f.key}`
            const id = `attr-${f.key}`
            const value = values.attributes[f.key] ?? ''
            return (
              <Field key={f.key} id={id} label={`${f.label}${f.unit ? ` (${f.unit})` : ''}${f.required ? '' : ' · isteğe bağlı'}`} error={errors[key]}>
                {f.type === 'select' ? (
                  <select id={id} className="field" value={value} onChange={(e) => setAttr(f.key, e.target.value)} {...err(key)}>
                    <option value="">Seç</option>
                    {f.options?.map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                ) : (
                  <input
                    id={id}
                    className={`field ${f.type === 'number' ? 'num' : ''}`}
                    inputMode={f.type === 'number' ? 'numeric' : undefined}
                    value={value}
                    placeholder={f.placeholder}
                    onChange={(e) => setAttr(f.key, e.target.value)}
                    {...err(key)}
                  />
                )}
              </Field>
            )
          })}
        </Step>

        <Step n={4} title="Fotoğraflar" hint="İsteğe bağlı, önerilir">
          <div className="sm:col-span-2">
            <ImageUploader
              images={values.images}
              onChange={(imgs) => set('images', imgs)}
              onError={(m) => notify(m, 'error')}
            />
          </div>
        </Step>

        <Step n={5} title="İletişim">
          <Field id="seller-name" label="Ad soyad" error={errors['seller.name']}>
            <input
              id="seller-name"
              className="field"
              autoComplete="name"
              value={values.seller.name}
              onChange={(e) => set('seller', { ...values.seller, name: e.target.value })}
              {...err('seller.name')}
            />
          </Field>
          <Field id="seller-phone" label="Telefon" error={errors['seller.phone']}>
            <input
              id="seller-phone"
              type="tel"
              className="field num"
              autoComplete="tel"
              value={values.seller.phone}
              onChange={(e) => set('seller', { ...values.seller, phone: e.target.value })}
              placeholder="05xx xxx xx xx"
              {...err('seller.phone')}
            />
          </Field>
        </Step>

        <div className="flex flex-col gap-3 border-t-[1.5px] border-ink pt-6 sm:flex-row sm:items-center">
          <button type="submit" className="btn btn-aqua md:min-h-[56px] md:px-8 md:text-[1.05rem]">
            <Roll>{submitLabel}</Roll>
          </button>
          <p className="t-meta text-muted">İlanın bu tarayıcıda saklanır, istediğin zaman düzenleyip silebilirsin.</p>
        </div>
      </div>

      {/* Canlı önizleme */}
      <aside aria-label="Önizleme" className="mt-16 lg:col-span-4 lg:col-start-9 lg:mt-0">
        <div className="lg:sticky lg:top-[100px]">
          <p className="t-meta mb-5 font-semibold text-muted">Önizleme: ilanın listede böyle görünecek</p>
          <div className="relative mx-[14px] md:mx-[22px]">
            <div className="aspect-[4/3] overflow-hidden rounded-[14px] bg-[#ebe6dd]">
              <ListingImage src={values.images[0]} alt="" category={values.category} />
            </div>
            <Arms />
          </div>
          <div className="mx-[14px] mt-4 md:mx-[22px]">
            <p className="t-meta text-muted">
              <span className="font-semibold text-ink">{values.subcategory || category.name}</span>
              {values.city && ` · ${values.district ? `${values.district}, ` : ''}${values.city}`}
            </p>
            <p className="mt-1.5 line-clamp-2 text-[1.06rem] leading-snug font-semibold">
              {values.title.trim() || 'İlan başlığın burada görünecek'}
            </p>
            <p className="num mt-2 text-[1.2rem] font-[750]">{values.price > 0 ? formatPrice(values.price) : '0 TL'}</p>
          </div>
        </div>
      </aside>
    </form>
  )
}
