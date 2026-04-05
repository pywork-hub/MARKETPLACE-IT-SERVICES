import type {
	BannerFragment,
	CollectionFragment,
} from '@/__generated__/directus/output'
import Banner from '@/components/templates/banner/Banner'
import Collection from '@/components/templates/collection/Collection'
import type { IPage } from '@/shared/interfaces/components/screens/page/page.interface'
import type { FC } from 'react'
import styles from './Page.module.scss'
import Catalog from '@/components/templates/catalog/Catalog'

const Page: FC<IPage> = ({ page }) => {
	return page?.body?.map((block, index) => {
		switch (block.type) {
			case 'banner': {
				return (
					<Banner
						key={index}
						className={styles.banner}
						banner={block.item as BannerFragment}
					/>
				)
			}
			case 'collection': {
				return (
					<Collection
						key={index}
						className={styles.collection}
						collection={block.item as CollectionFragment}
					/>
				)
			}
			case 'catalog': {
				return (
					<Catalog
						key={index}
						className={styles.collection}
						collection={block.item as CollectionFragment}
					/>
				)
			}
			default:
				return null
		}
	})
}

export default Page
