import { FAVORITE_ERROR } from '@/notifications/error/favorite/favorite.error'
import { Storage } from '@/shared/enums/storage/storage.enum'
import type { IFavoritesStore } from '@/shared/interfaces/store/favorites/favorites.interface'
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useFavoritesStore = create<IFavoritesStore>()(
	persist(
		(set, get) => ({
			ids: [],
			count: 0,
			toggleFavorites: (id) => {
				const { ids } = get()

				if (ids.includes(id)) {
					set({
						ids: ids.filter((storedId) => storedId !== id),
						count: ids.length - 1,
					})
					return
				}

				if (ids.length >= 100) {
					FAVORITE_ERROR.LIMIT()
					return
				}

				set({
					ids: [...ids, id],
					count: ids.length + 1,
				})
			},
			isFavorite: (id) => {
				return get().ids.includes(id)
			},
		}),
		{
			name: Storage.FAVORITES,
			version: 1,
			partialize: (state) => ({
				ids: state.ids,
				count: state.count,
			}),
		}
	)
)
