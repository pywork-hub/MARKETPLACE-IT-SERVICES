import type {
	ICartProduct,
	ICartStore,
} from '@/shared/interfaces/store/cart/cart.interface'

export interface ICartItems extends Pick<
	ICartStore,
	'updateCart' | 'removeFromCart'
> {
	items: ICartProduct[]
}
