'use client'

import Container from '@/components/common/container/Container'
import Image from '@/components/common/image/Image'
import type { IBanner } from '@/shared/interfaces/components/templates/banner/banner.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import { formatFilePath } from '@/utils/formats/file/format-file-path.util'
import { formatImage } from '@/utils/formats/file/format-image.util'
import Link from 'next/link'
import type { FC } from 'react'
import 'swiper/css'
import { Autoplay, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import styles from './Banner.module.scss'

const renderItem = (item: any, index: number) => (
	<div key={index} className={styles.item}>
		{item?.file &&
			(item.file.type.startsWith('image/') ? (
				<Image
					{...formatImage(item.file, {
						width: 1920,
						height: 850,
					})}
					alt={item?.heading || ''}
					decoding="async"
					loading="lazy"
				/>
			) : (
				item.file.type.startsWith('video/') && (
					<video
						src={formatFilePath(item.file.filename_disk)}
						width={1920}
						height={850}
					/>
				)
			))}
		<div className={styles.box}>
			{item?.caption && <h3 className={styles.caption}>{item.caption}</h3>}
			{item?.heading && <h2 className={styles.heading}>{item.heading}</h2>}
			{item?.description && (
				<p className={styles.description}>{item.description}</p>
			)}
			{item?.button && (
				<Link className={styles.button} href={item.button.link}>
					{item.button.label}
				</Link>
			)}
		</div>
		<div className={styles.overlay} />
	</div>
)

const Banner: FC<IBanner> = ({ banner, className }) => {
	const isSlider = banner.items.length > 1

	const isXL = banner.size === 'xl'

	return (
		<section className={className}>
			<Container
				className={formatClassName([styles.wrapper, styles[banner.size]])}
				size={isXL ? 'disabled' : 'md'}
			>
				{isSlider ? (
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
						{banner.items.map((item, index) => (
							<SwiperSlide key={index}>{renderItem(item, index)}</SwiperSlide>
						))}
					</Swiper>
				) : (
					renderItem(banner.items[0], 0)
				)}
			</Container>
		</section>
	)
}

export default Banner
