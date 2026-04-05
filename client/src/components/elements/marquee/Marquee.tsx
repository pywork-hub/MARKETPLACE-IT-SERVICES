import type { IMarquee } from '@/shared/interfaces/components/elements/marquee/marquee.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import type { FC } from 'react'
import styles from './Marquee.module.scss'

const Marquee: FC<IMarquee> = ({
	marquee,
	listClassName,
	itemClassName,
	className,
}) => {
	return (
		<div className={formatClassName([styles.marquee, className])}>
			{Array.from({ length: 5 }).map((_, index) => (
				<ul
					key={index}
					className={formatClassName([styles.items, listClassName])}
				>
					{marquee?.map((item, index) => (
						<li
							key={index}
							className={formatClassName([styles.item, itemClassName])}
						>
							{item?.label}
						</li>
					))}
				</ul>
			))}
		</div>
	)
}

export default Marquee
