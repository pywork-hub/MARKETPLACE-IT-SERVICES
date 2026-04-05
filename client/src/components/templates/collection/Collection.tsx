'use client'

import type {
	CategoryFragment,
	ProductFragment,
} from '@/__generated__/directus/output'
import Container from '@/components/common/container/Container'
import Category from '@/components/parts/category/Category'
import Product from '@/components/parts/product/Product'
import type { ICollection } from '@/shared/interfaces/components/templates/collection/collection.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import type { FC } from 'react'
import { Autoplay, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import styles from './Collection.module.scss'

const renderItem = (block: any, index: number) => {
	switch (block.type) {
		case 'product': {
			return (
				<Product
					key={index}
					className={styles.item}
					product={block.item as ProductFragment}
				/>
			)
		}
		case 'category': {
			return (
				<Category
					key={index}
					className={styles.item}
					category={block.item as CategoryFragment}
				/>
			)
		}
		default:
			return null
	}
}

const Collection: FC<ICollection> = ({ collection, className }) => {
	return (
		<section className={className}>
			<Container
				className={styles.wrapper}
				size={collection.size === 'lg' ? 'disabled' : 'md'}
			>
				{(collection.heading || collection.excerpt) && (
					<div className={styles.box}>
						{collection.heading && (
							<h2 className={styles.heading}>{collection.heading}</h2>
						)}
						{collection.excerpt && (
							<p className={styles.description}>{collection.excerpt}</p>
						)}
					</div>
				)}
				{collection.is_slider && collection.items.length > 5 ? (
					<Swiper
						className={styles.swiper}
						slidesPerView={1}
						autoplay={{ delay: 5000, disableOnInteraction: false }}
						pagination={{
							horizontalClass: styles.dots,
							bulletClass: styles.dot,
							bulletActiveClass: styles.current,
							clickable: true,
						}}
						modules={[Autoplay, Pagination]}
						speed={1000}
						loop
						grabCursor
					>
						{collection?.items?.map((block, index) => (
							<SwiperSlide key={index}>{renderItem(block, index)}</SwiperSlide>
						))}
					</Swiper>
				) : (
					<ul
						className={formatClassName([styles.items, styles[collection.size]])}
					>
						{collection?.items?.map((block, index) => renderItem(block, index))}
					</ul>
				)}
			</Container>
		</section>
	)
}

export default Collection
