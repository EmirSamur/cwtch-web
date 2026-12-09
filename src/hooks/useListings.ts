import { useSyncExternalStore } from 'react'
import { listingStore } from '../services/listingStore'

/** Tüm ilanları döner; bir ilan eklenince/güncellenince/silinince bileşen yeniden çizilir. */
export const useListings = () =>
  useSyncExternalStore(listingStore.subscribe, () => listingStore.getAll())

export const useListing = (id: string | undefined) =>
  useSyncExternalStore(listingStore.subscribe, () => (id ? listingStore.getById(id) : undefined))

export const useFavorites = () =>
  useSyncExternalStore(listingStore.subscribe, () => listingStore.getFavorites())
