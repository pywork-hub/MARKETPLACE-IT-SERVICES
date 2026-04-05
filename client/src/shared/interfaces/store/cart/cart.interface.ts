import type { ProductFragment } from '@/__generated__/directus/output'

export interface ICartProduct {
	quantity: number
	item: ProductFragment
}

export interface ICartStore {
	count: number
	items: ICartProduct[]
	isShow: boolean
	setIsShow: (isShow: boolean) => void
	addToCart: (item: ProductFragment) => void
	removeFromCart: (id: string) => void
	updateCart: (id: string, quantity: number) => void
}
