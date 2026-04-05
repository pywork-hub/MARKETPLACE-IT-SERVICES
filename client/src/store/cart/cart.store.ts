import { useToggleScrollBar } from '@/hooks/helpers/toggle-scrollbar/useToggleScrollBar.hook'
import { CART_ERROR } from '@/notifications/error/cart/cart.error'
import { Storage } from '@/shared/enums/storage/storage.enum'
import type { ICartStore } from '@/shared/interfaces/store/cart/cart.interface'
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useCartStore = create<ICartStore>()(
	persist(
		(set, get) => ({
			count: 0,
			items: [],
			isShow: false,
			setIsShow: (isShow) => {
				useToggleScrollBar(isShow)

				set({ isShow })
			},
			addToCart: (product) => {
				const { items, count } = get()

				if (count >= 50) {
					CART_ERROR.LIMIT()
					return
				}

				const existing = items.find(
					(cartItem) => cartItem.item.id === product.id
				)

				if (existing) {
					const maxStock = Math.min(existing.item.stock, 10)

					set({
						isShow: true,
						items: items.map((cartItem) =>
							cartItem.item.id === product.id
								? {
										...cartItem,
										quantity: Math.min(cartItem.quantity + 1, maxStock),
									}
								: cartItem
						),
						count: count + 1,
					})

					return
				}

				set({
					isShow: true,
					items: [...items, { item: product, quantity: 1 }],
					count: count + 1,
				})
			},
			removeFromCart: (id) => {
				const { items, count } = get()

				const removedItem = items.find((cartItem) => cartItem.item.id === id)

				if (!removedItem) return

				set({
					items: items.filter((cartItem) => cartItem.item.id !== id),
					count: count - removedItem.quantity,
				})
			},
			updateCart: (id, quantity) => {
				if (quantity <= 0) {
					get().removeFromCart(id)
					return
				}

				set({
					items: get().items.map((cartItem) =>
						cartItem.item.id === id ? { ...cartItem, quantity } : cartItem
					),
				})
			},
		}),
		{
			name: Storage.CART,
			version: 1,
			partialize: (state) => ({
				items: state.items,
				count: state.count,
			}),
		}
	)
)
