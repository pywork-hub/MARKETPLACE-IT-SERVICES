import { PUBLIC_ROUTE } from '@/base/route/route.base'
import Image from '@/components/common/image/Image'
import Rating from '@/components/elements/rating/Rating'
import ChevronDownIcon from '@/components/icons/ChevronDownIcon'
import TrashIcon from '@/components/icons/TrashIcon'
import type { ICartItems } from '@/shared/interfaces/components/templates/cart/cart.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import { formatImage } from '@/utils/formats/file/format-image.util'
import { formatPrice } from '@/utils/formats/price/format-price.util'
import { getPercent } from '@/utils/helpers/math/get-percent.util'
import Link from 'next/link'
import type { FC } from 'react'
import styles from './CartItems.module.scss'

const CartItems: FC<ICartItems> = ({ items, updateCart, removeFromCart }) => {
	return (
		<ul className={styles.items}>
			{items.map(({ item, quantity }) => {
				const inStock = item.stock > 0

				return (
					<li key={item.id} className={styles.item}>
						<div className={styles.media}>
							{!inStock ? (
								<div className={styles.unavailable}>Нет в наличии</div>
							) : (
								item.compare_price && (
									<div
										className={styles.off}
									>{`${getPercent(item.price, item.compare_price)}% Скидка`}</div>
								)
							)}
							<Link
								className={styles.link}
								href={PUBLIC_ROUTE.PRODUCT(item.slug)}
							>
								<Image
									{...formatImage(item.files[0].directus_files_id, {
										width: 300,
										height: 400,
									})}
									alt={item.short_heading}
									decoding="async"
									loading="lazy"
								/>
							</Link>
						</div>
						<div className={styles.details}>
							<div className={styles.box}>
								{item.categories.length > 0 && (
									<div className={styles.category}>
										{item.categories[0].category_id.subheading}
									</div>
								)}
								<h4 className={styles.name}>{item.short_heading}</h4>
								<div
									className={formatClassName([
										styles.stock,
										inStock ? styles.green : styles.red,
									])}
								>
									<span className={styles.indicator} />
									<span>
										{inStock ? `${item.stock} в наличии` : 'Нет в наличии'}
									</span>
								</div>
								<span className={styles.indicator} />
								<Rating
									className={styles.rating}
									rating={item.average_rating}
								/>
								<div className={styles.price}>
									<div className={styles.original}>
										{formatPrice(item.price)}
									</div>
									{item.compare_price && (
										<div className={styles.sale}>
											{formatPrice(item.compare_price)}
										</div>
									)}
								</div>
							</div>
							<div className={styles.actions}>
								<button
									className={styles.remove}
									onClick={() => removeFromCart(item.id)}
								>
									<TrashIcon />
								</button>
								<div className={styles.quantity}>
									<span>Qty: {quantity}</span>
									<ChevronDownIcon />
									<select
										className={styles.select}
										onChange={({ target }) =>
											updateCart(item.id, Number(target.value))
										}
										value={quantity}
									>
										{Array.from({
											length: item.stock > 10 ? 10 : item.stock,
										}).map((_, index) => {
											const quantity = index + 1

											return (
												<option key={index} value={quantity}>
													{quantity}
												</option>
											)
										})}
									</select>
								</div>
							</div>
						</div>
					</li>
				)
			})}
		</ul>
	)
}

export default CartItems
