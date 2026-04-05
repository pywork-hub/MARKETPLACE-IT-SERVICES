'use client'

import { SECURE_ROUTE } from '@/base/route/route.base'
import Container from '@/components/common/container/Container'
import Logo from '@/components/elements/logo/Logo'
import Marquee from '@/components/elements/marquee/Marquee'
import Menu from '@/components/elements/menu/Menu'
import Search from '@/components/elements/search/Search'
import HeartIcon from '@/components/icons/HeartIcon'
import Cart from '@/components/templates/cart/Cart'
import type { IHeader } from '@/shared/interfaces/components/layout/header/header.interface'
import { useUserStore } from '@/store/user/user.store'
import { formatImage } from '@/utils/formats/file/format-image.util'
import Link from 'next/link'
import type { FC } from 'react'
import styles from './Header.module.scss'
import HeaderAuth from './auth/HeaderAuth'
import HeaderUser from './user/HeaderUser'

const Header: FC<IHeader> = ({ header, logo }) => {
	const { isUserLoading, user } = useUserStore()

	return (
		<header className={styles.header}>
			{header.marquee && (
				<Marquee
					className={styles.marquee}
					listClassName={styles.cols}
					itemClassName={styles.col}
					marquee={header.marquee}
				/>
			)}
			<Container className={styles.wrapper}>
				{header.menu && (
					<nav className={styles.navigation}>
						<Menu
							className={styles.menu}
							itemClassName={styles.item}
							linkClassName={styles.link}
							submenuClassName={styles.submenu}
							items={header.menu}
						/>
					</nav>
				)}
				{logo && (
					<Logo
						className={styles.logo}
						{...formatImage(logo, {
							width: 300,
							height: 300,
						})}
						decoding="sync"
						loading="eager"
					/>
				)}
				<div className={styles.buttons}>
					<Search className={styles.popup} toggleClassName={styles.search} />
					{!isUserLoading &&
						(user ? (
							<>
								<Cart className={styles.cart} />
								<Link
									className={styles.favorites}
									href={SECURE_ROUTE.FAVORITES}
								>
									<HeartIcon />
								</Link>
								<HeaderUser user={user} />
							</>
						) : (
							<HeaderAuth />
						))}
				</div>
			</Container>
		</header>
	)
}

export default Header
