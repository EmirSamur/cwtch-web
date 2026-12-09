import type { Listing, ListingInput } from '../interfaces'
import { SEED_LISTINGS } from '../data/seed'

/**
 * İlanların LocalStorage'da tutulduğu veri katmanı.
 *
 * - Ekle (create), Listele (getAll / getById), Güncelle (update), Sil (remove)
 * - Favoriler ayrı bir anahtarda id listesi olarak tutulur.
 * - Bileşenler subscribe() ile değişikliklerden haberdar olur (useSyncExternalStore).
 */

const LISTINGS_KEY = 'cwtch.listings.v1'
const FAVORITES_KEY = 'cwtch.favorites.v1'
const SELLER_KEY = 'cwtch.seller.v1'

export class StorageFullError extends Error {
  constructor() {
    super('Tarayıcı hafızası doldu. Daha az ya da daha küçük fotoğrafla tekrar dene.')
    this.name = 'StorageFullError'
  }
}

type Listener = () => void
const listeners = new Set<Listener>()

let listingsCache: Listing[] | null = null
let favoritesCache: string[] | null = null

const read = <T,>(key: string): T | null => {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : null
  } catch {
    return null
  }
}

const write = (key: string, value: unknown) => {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch (err) {
    if (err instanceof DOMException && (err.name === 'QuotaExceededError' || err.code === 22)) {
      throw new StorageFullError()
    }
    throw err
  }
}

const emit = () => listeners.forEach((l) => l())

const loadListings = (): Listing[] => {
  if (listingsCache) return listingsCache
  const stored = read<Listing[]>(LISTINGS_KEY)
  if (stored && Array.isArray(stored)) {
    listingsCache = stored
  } else {
    // İlk ziyaret: örnek ilanlarla başla
    listingsCache = SEED_LISTINGS
    try {
      write(LISTINGS_KEY, listingsCache)
    } catch {
      /* gizli sekme vb. durumlarda yalnızca bellekte tut */
    }
  }
  return listingsCache
}

const saveListings = (next: Listing[]) => {
  write(LISTINGS_KEY, next) // önce kaydet: hafıza doluysa cache bozulmasın
  listingsCache = next
  emit()
}

const newId = () => `l-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`

export const listingStore = {
  subscribe(listener: Listener) {
    listeners.add(listener)
    // Başka sekmede yapılan değişiklikleri de yakala
    const onStorage = (e: StorageEvent) => {
      if (e.key === LISTINGS_KEY) listingsCache = null
      if (e.key === FAVORITES_KEY) favoritesCache = null
      if (e.key === LISTINGS_KEY || e.key === FAVORITES_KEY) listener()
    }
    window.addEventListener('storage', onStorage)
    return () => {
      listeners.delete(listener)
      window.removeEventListener('storage', onStorage)
    }
  },

  // ---------- LİSTELE ----------
  getAll(): Listing[] {
    return loadListings()
  },

  getById(id: string): Listing | undefined {
    return loadListings().find((l) => l.id === id)
  },

  // ---------- EKLE ----------
  create(input: ListingInput): Listing {
    const now = new Date().toISOString()
    const listing: Listing = {
      ...input,
      id: newId(),
      featured: false,
      isMine: true,
      createdAt: now,
      updatedAt: now,
    }
    saveListings([listing, ...loadListings()])
    return listing
  },

  // ---------- GÜNCELLE ----------
  update(id: string, input: ListingInput): Listing {
    const current = this.getById(id)
    if (!current) throw new Error('İlan bulunamadı')
    const updated: Listing = { ...current, ...input, updatedAt: new Date().toISOString() }
    saveListings(loadListings().map((l) => (l.id === id ? updated : l)))
    return updated
  },

  // ---------- SİL ----------
  remove(id: string) {
    saveListings(loadListings().filter((l) => l.id !== id))
    if (this.getFavorites().includes(id)) this.toggleFavorite(id)
  },

  // ---------- FAVORİLER ----------
  getFavorites(): string[] {
    if (!favoritesCache) favoritesCache = read<string[]>(FAVORITES_KEY) ?? []
    return favoritesCache
  },

  toggleFavorite(id: string): boolean {
    const favs = this.getFavorites()
    const next = favs.includes(id) ? favs.filter((f) => f !== id) : [id, ...favs]
    write(FAVORITES_KEY, next)
    favoritesCache = next
    emit()
    return next.includes(id)
  },

  // ---------- SON KULLANILAN SATICI BİLGİSİ (form kolaylığı) ----------
  getLastSeller() {
    return read<{ name: string; phone: string }>(SELLER_KEY)
  },
  setLastSeller(seller: { name: string; phone: string }) {
    try {
      write(SELLER_KEY, seller)
    } catch {
      /* önemli değil */
    }
  },

  /** Tüm veriyi örnek ilanlara döndürür (İlanlarım sayfasındaki "demo verisini sıfırla"). */
  reset() {
    favoritesCache = []
    write(FAVORITES_KEY, [])
    saveListings(SEED_LISTINGS)
  },
}
