import { PUBLIC_ROUTE } from '@/base/route/route.base'
import Image from '@/components/common/image/Image'
import type { ICategory } from '@/shared/interfaces/components/parts/category/category.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import { formatImage } from '@/utils/formats/file/format-image.util'
import Link from 'next/link'
import type { FC } from 'react'
import styles from './Category.module.scss'

const Category: FC<ICategory> = ({ className, Element = 'li', category }) => {
	return (
		<Element className={formatClassName([styles.category, className])}>
			<Link className={styles.link} href={PUBLIC_ROUTE.CATEGORY(category.slug)}>
				<Image
					{...formatImage(category.image, {
						width: 800,
						height: 1000,
					})}
					alt={category.short_heading}
					decoding="async"
					loading="lazy"
				/>
				<div className={styles.box}>
					<h5 className={styles.heading}>{category.short_heading}</h5>
					<h6 className={styles.subheading}>{category.subheading}</h6>
				</div>
				<div className={styles.overlay} />
			</Link>
		</Element>
	)
}

export default Category
