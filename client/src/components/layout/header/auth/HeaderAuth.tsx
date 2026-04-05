import UserCircleIcon from '@/components/icons/UserCircleIcon'
import Auth from '@/components/templates/auth/Auth'
import { useAuth } from '@/hooks/components/templates/auth/useAuth.hook'
import type { FC } from 'react'
import styles from '../Header.module.scss'

const HeaderAuth: FC = () => {
	const { state, outside } = useAuth()

	return (
		<>
			<button
				ref={outside.buttonRef}
				className={styles.auth}
				onClick={outside.toggle}
			>
				<UserCircleIcon />
			</button>
			{outside.isShow && <Auth {...state} {...outside} />}
		</>
	)
}

export default HeaderAuth
