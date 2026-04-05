import Container from '@/components/common/container/Container'
import type { ICatalog } from '@/shared/interfaces/components/templates/catalog/catalog.interface'
import type { FC } from 'react'
import styles from './Catalog.module.scss'

const Catalog: FC<ICatalog> = ({ className, catalog }) => {
	return (
		<section className={className}>
			<Container className={styles.wrapper}>
				{catalog.filters.length > 0 && <div></div>}
				<div className={styles.catalog}>
					<ul className={styles.products}></ul>
				</div>
			</Container>
		</section>
	)
}

export default Catalog
