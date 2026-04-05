import Container from '@/components/common/container/Container'
import type { FC } from 'react'
import styles from './Slider.module.scss'

const Slider: FC = () => {
	return (
		<section className={styles.section}>
			<Container className={styles.container}>
				<h2 className={styles.heading}>Featured Products</h2>
				<p className={styles.description}>
					Our jewelry is made by the finest artists and carefully selected to
					reflect your style and personality
				</p>
				<ul className={styles.products}>
					
				</ul>
			</Container>
		</section>
	)
}

export default Slider
