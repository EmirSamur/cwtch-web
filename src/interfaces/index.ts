// Uygulamanın tüm veri tipleri burada tanımlanır.

export type CategoryId = 'emlak' | 'vasita' | 'ikinci-el'

export interface Seller {
  name: string
  phone: string
}

export interface Listing {
  id: string
  title: string
  category: CategoryId
  subcategory: string
  price: number
  city: string
  district: string
  description: string
  /** Fotoğraf adresleri (URL ya da yüklenen fotoğrafın data URL'i). İlki kapak fotoğrafıdır. */
  images: string[]
  /** Kategoriye özel alanlar: oda sayısı, km, marka vb. */
  attributes: Record<string, string>
  seller: Seller
  featured: boolean
  /** Bu tarayıcıda, kullanıcının kendisinin verdiği ilan mı? */
  isMine: boolean
  createdAt: string
  updatedAt: string
}

/** Formdan gelen veri: id ve tarihler sistem tarafından verilir. */
export type ListingInput = Omit<Listing, 'id' | 'createdAt' | 'updatedAt' | 'isMine' | 'featured'>

export type FieldType = 'text' | 'number' | 'select'

export interface CategoryField {
  key: string
  label: string
  type: FieldType
  options?: string[]
  unit?: string
  placeholder?: string
  required?: boolean
  /** Sayı binlik ayraçsız mı gösterilsin? (ör. model yılı: 2021) */
  raw?: boolean
  /** Kartta öne çıkan özelliklerden biri mi? */
  highlight?: boolean
}

export interface Category {
  id: CategoryId
  name: string
  tagline: string
  subcategories: string[]
  fields: CategoryField[]
}

export type SortKey = 'newest' | 'oldest' | 'price-asc' | 'price-desc'

export interface ListingFilters {
  q: string
  category: CategoryId | ''
  subcategory: string
  city: string
  minPrice: string
  maxPrice: string
  sort: SortKey
}

export type ToastKind = 'success' | 'error' | 'info'

export interface Toast {
  id: number
  kind: ToastKind
  message: string
}
