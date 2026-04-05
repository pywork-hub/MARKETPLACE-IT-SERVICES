import { SECURE_ROUTE } from '@/base/route/route.base'
import Image from '@/components/common/image/Image'
import Loader from '@/components/elements/loader/Loader'
import LogoutIcon from '@/components/icons/LogoutIcon'
import PackageCheckIcon from '@/components/icons/PackageCheckIcon'
import UserCircleIcon from '@/components/icons/UserCircleIcon'
import { useLogout } from '@/hooks/api/server/auth/logout/useLogout.hook'
import { useOutside } from '@/hooks/helpers/outside/useOutside.hook'
import type { IUserStoreUserExist } from '@/shared/interfaces/store/user/user.interface'
import { formatImage } from '@/utils/formats/file/format-image.util'
import Link from 'next/link'
import type { FC } from 'react'
import styles from './HeaderUser.module.scss'

const HeaderUser: FC<IUserStoreUserExist> = ({ user }) => {
	const outside = useOutside<HTMLDivElement>()

	const { onLogout, isLoading } = useLogout()

	return (
		<>
			<button
				ref={outside.buttonRef}
				className={styles.toggle}
				onClick={outside.toggle}
			>
				<Image
					{...formatImage(user.avatar, {
						width: 100,
						height: 100,
					})}
					alt={`${user.first_name} ${user.last_name}`}
					decoding="async"
					loading="lazy"
				/>
			</button>
			{outside.isShow && (
				<div ref={outside.ref} className={styles.popup}>
					<div className={styles.name}>
						{user.first_name && user.last_name
							? `${user.first_name} ${user.last_name}`
							: user.username}
					</div>
					<ul className={styles.list}>
						<li className={styles.item}>
							<Link className={styles.link} href={SECURE_ROUTE.ACCOUNT.PROFILE}>
								<UserCircleIcon />
								<span>Профиль</span>
							</Link>
						</li>
						<li className={styles.item}>
							<Link className={styles.link} href={SECURE_ROUTE.ACCOUNT.ORDERS}>
								<PackageCheckIcon />
								<span>Мои Заказы</span>
							</Link>
						</li>
					</ul>
					{isLoading ? (
						<div className={styles.logout}>
							<Loader className={styles.loader} />
						</div>
					) : (
						<button className={styles.logout}>
							<LogoutIcon />
							<span>Выйти</span>
						</button>
					)}
				</div>
			)}
		</>
	)
}

export default HeaderUser
