import Container from '@/components/common/container/Container'
import type { FC } from 'react'
import styles from './NotFound.module.scss'

const NotFound: FC = () => {
	return (
		<section className={styles.section}>
			<Container className={styles.wrapper}>Not Found</Container>
		</section>
	)
}

export default NotFound
