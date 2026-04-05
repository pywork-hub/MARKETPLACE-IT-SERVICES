export interface IFavoritesStore {
	ids: string[]
	count: number
	toggleFavorites: (id: string) => void
	isFavorite: (id: string) => boolean
}
