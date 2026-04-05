'use client'

import { PUBLIC_ROUTE } from '@/base/route/route.base'
import Image from '@/components/common/image/Image'
import Rating from '@/components/elements/rating/Rating'
import CartIcon from '@/components/icons/CartIcon'
import HeartIcon from '@/components/icons/HeartIcon'
import type { IProduct } from '@/shared/interfaces/components/parts/product/product.interface'
import { useCartStore } from '@/store/cart/cart.store'
import { useFavoritesStore } from '@/store/favorites/favorites.store'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import { formatImage } from '@/utils/formats/file/format-image.util'
import { formatPrice } from '@/utils/formats/price/format-price.util'
import { getPercent } from '@/utils/helpers/math/get-percent.util'
import Link from 'next/link'
import type { FC } from 'react'
import styles from './Product.module.scss'

const Product: FC<IProduct> = ({ className, Element = 'li', product }) => {
	const { addToCart } = useCartStore()
	const { toggleFavorites, isFavorite } = useFavoritesStore()

	return (
		<Element className={formatClassName([styles.product, className])}>
			<Link className={styles.link} href={PUBLIC_ROUTE.PRODUCT(product.slug)}>
				<div className={styles.media}>
					{product.stock <= 0 ? (
						<div className={styles.stock}>Нет в наличии</div>
					) : (
						product.compare_price && (
							<div
								className={styles.off}
							>{`${getPercent(product.price, product.compare_price)}% Скидка`}</div>
						)
					)}
					<Image
						{...formatImage(product.files?.[0]?.directus_files_id, {
							width: 800,
							height: 1000,
						})}
						alt={product.short_heading}
						decoding="async"
						loading="lazy"
					/>
				</div>
				<div className={styles.details}>
					{product.categories.length > 0 && (
						<div className={styles.category}>
							{product.categories[0].category_id.subheading}
						</div>
					)}
					<h3 className={styles.name}>{product.short_heading}</h3>
					<div className={styles.rating}>
						<Rating className={styles.rate} rating={product.average_rating} />
						<span
							className={styles.reviews}
						>{`${product.reviews_func.count} отзывов`}</span>
					</div>
					<div className={styles.price}>
						<div className={styles.original}>{formatPrice(product.price)}</div>
						{product.compare_price && (
							<div className={styles.sale}>
								{formatPrice(product.compare_price)}
							</div>
						)}
					</div>
				</div>
			</Link>
			<div className={styles.bar}>
				<button
					className={formatClassName([
						styles.favorite,
						isFavorite(product.id) && styles.checked,
					])}
					onClick={() => toggleFavorites(product.id)}
				>
					<HeartIcon />
				</button>
				{product.stock > 0 && (
					<button className={styles.cart} onClick={() => addToCart(product)}>
						<CartIcon />
					</button>
				)}
			</div>
		</Element>
	)
}

export default Product
