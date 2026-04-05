import type { FC } from 'react'
import styles from './Advantage.module.scss'

const Advantage: FC = () => {
	return (
		<li className={styles.advantage}>
			<div className={styles.box}>
				<h4 className={styles.heading}>Exceptional Craftsmanship</h4>
				<p className={styles.description}>
					Every piece is meticulously designed and skillfully crafted.
				</p>
			</div>
		</li>
	)
}

export default Advantage
