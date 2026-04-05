import { useOutsideExternal } from '@/hooks/helpers/outside/useOutsideExternal.hook'
import { useCartStore } from '@/store/cart/cart.store'

export const useCart = () => {
	const store = useCartStore()

	const outside = useOutsideExternal<HTMLDivElement>(
		store.isShow,
		store.setIsShow
	)

	const itemsInStock = store.items.filter((cartItem) => cartItem.item.stock > 0)

	const originalTotal = itemsInStock.reduce((sum, cartItem) => {
		const originalPrice = cartItem.item.compare_price ?? cartItem.item.price

		return sum + originalPrice * cartItem.quantity
	}, 0)

	const discountedTotal = itemsInStock.reduce((sum, cartItem) => {
		return sum + cartItem.item.price * cartItem.quantity
	}, 0)

	return {
		store,
		outside,
		originalTotal,
		discountedTotal,
	}
}
