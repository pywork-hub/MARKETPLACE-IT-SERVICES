'use client'

import { PUBLIC_ROUTE, SECURE_ROUTE } from '@/base/route/route.base'
import CartIcon from '@/components/icons/CartIcon'
import CoinsIcon from '@/components/icons/CoinsIcon'
import XIcon from '@/components/icons/XIcon'
import { useCart } from '@/hooks/components/templates/cart/useCart.hook'
import type { IClassName } from '@/shared/interfaces/common/class-name/class-name.interface'
import { formatPrice } from '@/utils/formats/price/format-price.util'
import Link from 'next/link'
import type { FC } from 'react'
import Portal from '../portal/Portal'
import styles from './Cart.module.scss'
import CartItems from './items/CartItems'

const Cart: FC<IClassName> = ({ className }) => {
	const { store, outside, originalTotal, discountedTotal } = useCart()

	return (
		<>
			<button
				ref={outside.buttonRef}
				className={className}
				onClick={outside.toggle}
			>
				<CartIcon />
				{store.count > 0 && <span className={styles.count}>{store.count}</span>}
			</button>
			{outside.isShow && (
				<Portal>
					<div className={styles.overlay}>
						<div ref={outside.ref} className={styles.cart}>
							<div className={styles.head}>
								<h2 className={styles.heading}>Ваша корзина</h2>
								<button className={styles.close} onClick={outside.toggle}>
									<XIcon />
								</button>
							</div>
							{store.items.length > 0 ? (
								<>
									<div className={styles.content}>
										{/* {settings?.threshold?.value && (
											<CartBar
												cart={cart}
												threshold={Number(settings.threshold.value)}
											/>
										)} */}
										<CartItems
											items={store.items}
											updateCart={store.updateCart}
											removeFromCart={store.removeFromCart}
										/>
									</div>
									<div className={styles.foot}>
										<div className={styles.total}>
											<span>Итого к оплате</span>
											<div className={styles.cost}>
												<span className={styles.discounted}>
													{formatPrice(discountedTotal)}
												</span>
												<span className={styles.original}>
													{formatPrice(originalTotal)}
												</span>
											</div>
										</div>
										<Link
											className={styles.checkout}
											href={SECURE_ROUTE.CHECKOUT}
										>
											<CoinsIcon />
											<span>Оформить заказ</span>
										</Link>
									</div>
								</>
							) : (
								<div className={styles.empty}>
									<h2 className={styles.note}>Ваша корзина пуста</h2>
									<Link
										className={styles.button}
										href={PUBLIC_ROUTE.CATALOG}
										onClick={close}
									>
										<CartIcon />
										<span>Перейти к покупкам</span>
									</Link>
								</div>
							)}
						</div>
					</div>
				</Portal>
			)}
		</>
	)
}

export default Cart
